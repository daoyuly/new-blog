---
title: "开源架构日课 W1D2｜Redis：十七年不让命令并行执行"
date: 2027-01-05 09:00:00
tags:
  - 开源架构日课
  - Redis
  - 单线程
  - 事件循环
  - 持久化
  - 架构决策
description: "Redis 把 I/O、删除和持久化陆续挪出主线程，作者对 I/O 线程的表态也反转过，但任一时刻只有一个线程碰数据集；本文沿源码和作者原文追踪这条底线是怎么守住的、代价是什么。"
---

> **版本锚定**：源码固定在 Redis `8.12.2`，commit [`048c952b`](https://github.com/redis/redis/tree/048c952b2e2625af56ed152431a18556804a322d)（tag commit 日期 2026-12-08）。文中所有代码链接都指向这个 commit；涉及 Redis 6 的代码另行固定到 `6.0.0`（[`17dfd7ca`](https://github.com/redis/redis/tree/17dfd7cabbf7954f92b7a1243d4bb27fee5d4500)），涉及 8.0 的固定到 `8.0.0`（[`e91a340e`](https://github.com/redis/redis/tree/e91a340e241cf0abe3c6a0c254214fbe4aa1d95f)）。外部网页的访问日期均为 2026-12-31。
>
> **证据记号**：没有标记的陈述都附出处。**【推断】** 是我的推理，依据随文写出。**【未知】** 表示没找到证据。
>
> **一句话论点**：Redis 的多线程史，是一部把"能挪走的东西"挪出主线程的历史。作者对 I/O 线程的表态反转过，但"任一时刻只有一个线程碰数据集"这条底线一次都没动过。

---

## 引子：一条 DEL 让所有人等几秒

2015 年，antirez（Redis 作者 Salvatore Sanfilippo）在博客里描述过一个场景：

> "if you send Redis "DEL mykey" and your key happens to have 50 million objects, the server will block for seconds without serving anything in the meantime."
> ——antirez，[Lazy Redis is better Redis](http://antirez.com/news/93)，2015-09

一个含 5000 万元素的集合，一条 `DEL`，服务器**数秒**不响应任何客户端。这个说法十一年后仍然成立：我在 M4 Pro 上用 Redis 8.12.2 删除一个 500 万成员的集合（约 198 MB），`DEL` 耗时约 0.5 秒，同期另一条连接上的 `PING` 也整整等了 0.5 秒（第 5.2 节）。【推断】按线性外推，元素多十倍就是数秒。原因不在 DEL 写得差，在于 Redis 只有一个线程执行命令：这个线程在 `for` 循环里逐个释放内存，其他所有连接的请求都只能排队。

按直觉，加线程就能解决。但 Redis 从 2009 年第一个 commit 到 2026 年的 8.12.2，**从来没有让两个线程同时修改数据集**。它做的是另一件事：把释放内存、刷盘、读写 socket、解析协议这些工作一件件挪出主线程。客户端命令始终由主线程执行；模块的后台线程可以碰数据集，但要先拿到一把全局锁（GIL），而主线程每轮事件循环在进入睡眠前才释放它（第 2 节）。

这篇文章就讲这件事：为什么守着这条底线，每一次往外挪了什么，各付出了什么代价，以及作者在 I/O 线程上怎样改了主意。

---

## 0. 先自己设计

读下去之前，请先用 5 分钟写下你的方案。约束如下（基本是 Redis 2009 年面对的处境）：

1. **内存数据库**，数据结构不只是 KV，还有 list、set、sorted set、hash，而且**客户端之间会共享同一个结构**：A 在 `LPUSH`，B 在 `BLPOP` 等着取。
2. **绝大多数命令是微秒级**：一次哈希查找、一次链表头插入。
3. **目标是亚毫秒延迟、单机数万到数十万 QPS**。
4. **要持久化**，但不能因为写盘让在线请求卡住。
5. **主要靠一个人维护**，复杂度是硬成本。

请回答：

- 命令由几个线程执行？共享数据结构怎么保护？
- 持久化放在哪个线程或进程？
- 如果一条命令很慢（删除一个大 key），怎么办？

写完再往下读。第 7 节会让你拿自己的答案对照 Redis 的选择。

---

## 1. 背景：2009 年的约束与既有方案

### 1.1 它要替代什么

Redis 诞生时，内存缓存的主流是 Memcached。Memcached 走的是多线程路线：

> "Each worker thread is assigned connections, and runs its own epoll loop. The central hash table, LRU lists, and some statistics counters are covered by global locks. Protocol parsing, data transfer happens in threads. Data lookups and modifications happen under central locks."
> ——[memcached/doc/threads.txt#L7-L10](https://github.com/memcached/memcached/blob/79e35287df4cd9e410c3a160c2552ea40a335e2c/doc/threads.txt#L7-L10)（固定到该文件最后一次修改的 commit `79e3528`，2017-05-24）

后来 Memcached 把全局锁细化为按哈希桶加锁的 item lock（同一文件 ["THIS HAS CHANGED!" 一节](https://github.com/memcached/memcached/blob/79e35287df4cd9e410c3a160c2552ea40a335e2c/doc/threads.txt#L12)）。这条路之所以走得通，前提是 Memcached 的数据模型极简：一个 key 对应一个不透明的字节串，操作之间几乎没有交集。

### 1.2 Redis 的数据模型让这条路变难

antirez 在 2019 年回应"为什么不像 Memcached 那样多线程"时，把差异讲得很直接：

> "To make multithreaded an in-memory system like memcached, with a very simple data model, makes a lot of sense. A multi-threaded on-disk store is mandatory. A multi-threaded complex in-memory system is in the middle where things become ugly: Redis clients are not isolated, and data structures are complex. A thread doing LPUSH need to serve other threads doing LPOP. There is less to gain, and a lot of complexity to add."
> ——antirez，[An update about Redis developments in 2019](http://antirez.com/news/126)，2019-02-21

读这篇文章要先看清它拒绝的是什么。antirez 在同文开头给"memcached alike"多线程下了定义："the ability to scale a single Redis instance to multiple threads in order to increase the operations per second it can deliver in things like GET or SET and other simple commands. This involves making the I/O, command parsing and so forth multi threaded. So let’s call this thing “I/O threading”." 然后表态："I/O threading is not going to happen in Redis AFAIK"。

这篇文章里有四个判断，后面每一节都会用到：

- **I/O 线程化收益小**："Many Redis setups are network or memory bound actually."（同文）。这句话是用来否定 I/O 线程化的：他认为多数部署的瓶颈不在 CPU，把 I/O 和解析拆到多线程换不来多少吞吐。第 4.4 节会看到，一年后 Redis 6 交付的正是 I/O 线程化。
- **共享数据结构成本大**："Redis clients are not isolated"，一个线程做 `LPUSH` 要服务另一个线程的 `LPOP`。复杂数据结构加锁，每个结构都要考虑并发；阻塞命令（`BLPOP`）还要跨线程唤醒。
- **另有出路**："I really believe in a share-nothing setup, so the way I want to scale Redis is by improving the support for multiple Redis instances to be executed in the same host, especially via Redis Cluster."（同文）。要扩展就开多个实例，不在一个进程里加锁。
- **真正想要的是慢操作线程化**："What instead I *really want* a lot is slow operations threading … in the future (not sure if in Redis 6 or 7) we'll get key-level locking in the module system so that threads can completely acquire control of a key to process slow operations. … still to access the shared data set a global lock is needed: this will go away."（同文）。也就是说，他不反对别的线程碰数据集，反对的是让多个线程无协调地同时碰。

### 1.3 起点：一个事件循环

Redis 的第一个 commit（`ed9b544e1`，2009-03-22）就包含了 `ae.c`，一个 epoll/kqueue/select 之上的极简事件库。到 8.12.2，它的核心仍是同一个形状：

```c
int aeProcessEvents(aeEventLoop *eventLoop, int flags)
{
    ...
        if (eventLoop->beforesleep != NULL && (flags & AE_CALL_BEFORE_SLEEP))
            eventLoop->beforesleep(eventLoop);
        ...
        /* Call the multiplexing API, will return only on timeout or when
         * some event fires. */
        numevents = aeApiPoll(eventLoop, tvp);
        ...
        /* After sleep callback. */
        if (eventLoop->aftersleep != NULL && flags & AE_CALL_AFTER_SLEEP)
            eventLoop->aftersleep(eventLoop);

        for (j = 0; j < numevents; j++) {
            int fd = eventLoop->fired[j].fd;
            aeFileEvent *fe = &eventLoop->events[fd];
```
<small>[src/ae.c#L367-L420](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/ae.c#L367-L420)（节选）</small>

一轮循环：`beforeSleep` → 等待事件 → 逐个处理就绪的 fd。**`beforeSleep` 是后文的关键位置**：刷 AOF、发回复、把客户端交给 I/O 线程，全在这里按固定顺序发生。

---

## 2. 核心思想

> **任一时刻只有一个线程碰数据集：主线程，或持有 GIL 的模块线程。其他线程只做两类事：搬运字节（socket 读写、协议解析），以及做"已经与数据集脱钩"的善后（释放已摘除的对象、对已写入的文件 fsync、关闭文件）。**

客户端命令只在主线程执行。例外是模块：模块可以开自己的线程，用 [`RM_ThreadSafeContextLock`](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/module.c#L9491-L9498) 拿到全局锁后访问数据集。主线程平时持有这把锁，每轮在 `beforeSleep` 的最后一步释放："Before we are going to sleep, let the threads access the dataset by releasing the GIL. Redis main thread will not touch anything at this time."（[server.c#L2199-L2205](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L2199-L2205)），醒来后再重新拿锁（[server.c#L2214-L2224](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L2214-L2224)）。所以模块线程拿到的是"主线程睡着的那段时间"，碰数据集的仍然只有一个线程。

这条规则带来的好处是：所有命令天然**串行化**，`MULTI/EXEC`、Lua 脚本、`INCR` 这类操作不需要任何锁就是原子的。代价也直接：任何一条慢命令都会挡住所有人，单个实例最多用满一个核来执行命令。

后面四个机制，都是在不破坏这条规则的前提下，削减它的代价。

---

## 3. 架构总览：8.12.2 里一条 SET 怎么走

### 3.1 线程地图

```mermaid
flowchart LR
    subgraph IO["I/O 线程 ×N（io-threads > 1 时才有）"]
        R["读 socket<br/>解析 RESP"]
        W["写回复到 socket"]
    end
    subgraph MAIN["主线程（执行全部客户端命令）"]
        E["执行命令 call()"]
        A["写 AOF 缓冲 write(2)"]
        RW["handleClientsWithPendingWrites"]
    end
    subgraph BIO["bio 后台线程 ×3"]
        B1["bio_close_file"]
        B2["bio_aof：fsync"]
        B3["bio_lazy_free：释放对象"]
    end
    CH["fork 子进程：RDB / AOF 重写"]
    R -- "client 入队，eventfd 通知" --> E
    E --> A --> RW
    RW -- "client 交回" --> W
    E -. "UNLINK 大对象" .-> B3
    A -. "everysec 后台 fsync" .-> B2
    E -. "BGSAVE" .-> CH
```

*图 1｜8.12.2 的线程与进程分工（未画模块线程）。它说明：除了持 GIL 的模块线程，其他执行单元拿到的要么是字节流，要么是已经从数据集摘下来的东西。*

bio 线程的分工直接写在 [`bio.c` 的映射表](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/bio.c#L51-L66)里：三个 worker，分别叫 `bio_close_file`、`bio_aof`、`bio_lazy_free`。文件头注释写着设计意图："Every job type is assigned to a specific worker thread … Jobs handled by the same worker are guaranteed to be processed from the least-recently-inserted to the most-recently-inserted"（[bio.c#L1-L35](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/bio.c#L1-L35)）。按类型分 worker、每个 worker 内部 FIFO，所以 FLUSHALL 这类"提交多个任务再等完成"的流程不需要额外同步。

### 3.2 一条 SET 的三代路径

```mermaid
sequenceDiagram
    participant C as 客户端
    participant IO as I/O 线程
    participant M as 主线程
    participant K as 内核/AOF 文件
    alt Redis 5 及以前：全部在主线程
        C->>M: SET k v（socket 可读）
        M->>M: read + 解析 + 执行
        M->>K: beforeSleep：AOF write(2)
        M->>C: beforeSleep：写回复
    else Redis 6.0（io-threads > 1）：扇出-汇合
        C->>M: 多个 socket 可读
        Note over M,IO: 默认 io-threads-do-reads no：下面两步读与解析留在主线程，只有写回复走 I/O 线程
        M->>IO: 按 client 分片，置 pending 计数
        IO->>IO: read + 解析（仅当 io-threads-do-reads yes）
        M->>M: 忙等所有 I/O 线程完成
        M->>M: 逐个执行命令
        M->>IO: 扇出写回复，再次忙等
    else Redis 8.x（io-threads > 1）：异步，client 绑定线程
        C->>IO: socket 可读（I/O 线程自己的事件循环）
        IO->>IO: read + 解析，标记 PENDING_COMMAND
        IO->>M: client 入队，eventfd 唤醒
        M->>M: 执行命令
        M->>K: beforeSleep：AOF write(2)
        M->>IO: client 交回
        IO->>C: 写回复
    end
```

*图 2｜三代 I/O 模型对比。6.0 那一段画的是打开 `io-threads-do-reads` 的情形，默认配置下只有写回复线程化。它说明：线程化的范围从"无"扩大到"读写+解析"，同步方式从"主线程忙等"变成"队列加事件通知"，但三代的"执行命令"那一步都在主线程。*

三代路径的出处：Redis 5 的单线程路径见 `ae.c` 与 `networking.c`；6.0 的扇出-汇合见 [6.0.0 networking.c#L3091-L3154](https://github.com/redis/redis/blob/17dfd7cabbf7954f92b7a1243d4bb27fee5d4500/src/networking.c#L3091-L3154)；8.x 见 [PR #13695](https://github.com/redis/redis/pull/13695) 和 `iothread.c`。第 4.4、4.5 节逐段展开。

---

## 4. 关键机制

每个机制按同一结构写：**问题 → 备选 → 选择 → 代价**。

### 4.1 命令串行执行：单线程 + 事件循环

**问题**：多个客户端并发访问复杂、共享的数据结构，怎样保证正确，同时做到微秒级延迟？

**备选**：

| 方案 | 代表 | 为什么没选 |
|---|---|---|
| 每连接一线程 + 细粒度锁 | 传统 RDBMS 的线程模型 | 每种数据结构都要设计并发版本；`BLPOP` 这类阻塞命令需要跨线程唤醒。antirez："There is less to gain, and a lot of complexity to add."（[news/126](http://antirez.com/news/126)） |
| worker 线程 + 中心锁 / 分桶锁 | Memcached | 一个 list 或 set 是一个 key、落在一个桶里，单 key 命令按桶加锁并不难。难在跨 key 和跨客户端的语义：`MSET`、`SUNIONSTORE` 这类多 key 命令，`MULTI/EXEC` 和 Lua 脚本要求整段原子，`BLPOP` 要被另一个客户端的 `LPUSH` 唤醒。antirez 的说法是"Redis clients are not isolated … A thread doing LPUSH need to serve other threads doing LPOP"（[news/126](http://antirez.com/news/126)） |
| 单线程事件循环 | **Redis 的选择** | — |
| 慢操作线程化：让少数慢命令在别的线程里跑，用全局锁或键级锁与主线程协调 | antirez 2019 年"really want"的方向（[news/126](http://antirez.com/news/126)） | 不是替代，而是补充。模块线程 + GIL 已经实现（见第 2 节）；他设想的"key-level locking in the module system"，我在 8.12.2 的 `module.c` 里没找到对应 API，是否以其他形式交付【未知】 |

**选择**：一个线程，一个 `ae` 事件循环，命令按到达顺序串行执行。

**代价**：

1. **一条慢命令挡住所有人**。开头的 5000 万元素 DEL 就是例子；`KEYS *`、大集合的 `SMEMBERS`、长 Lua 脚本同理。
2. **单实例只能用满一个核执行命令**。官方给出的扩展方式是多实例和 Cluster（[news/126](http://antirez.com/news/126)）。
3. **所有可能阻塞的系统调用都要想办法挪走**：fsync、大块内存释放、关闭大文件。第 4.2、4.3 节讲的就是这些。

> **为什么"单线程反而快"？** 常见说法是"避免了锁和上下文切换"。这只说对一半。antirez 2019 年那句"Many Redis setups are network or memory bound actually."（[news/126](http://antirez.com/news/126)）常被引来回答这个问题，但它在原文里针对的是 **I/O 线程化**：多数部署瓶颈不在 CPU，把 I/O 和解析拆到多线程收益有限。反对多线程执行命令的主要理由是上表里的共享语义成本，不是这句话。而如果负载确实是 CPU 瓶颈（大量小请求、高连接数），连 I/O 线程化的这条论证也不成立，Redis 6 和 8 的 I/O 线程正是为这种情况补的（第 5.2 节的实测里，`io-threads=1` 时主线程 CPU 约 99%）。

### 4.2 持久化：fork 子进程做快照，后台线程做 fsync

**问题**：内存数据要落盘，但写盘（尤其 fsync）可能阻塞几十毫秒到数秒，主线程等不起。

#### RDB：用 fork 拿到一致快照

**备选**（以下前两项是我设想的备选，用来对照 fork 的好处，不是 Redis 历史上讨论过的方案；我没有找到 antirez 比较这几种做法的原文）：

- 主线程边服务边遍历写盘：遍历期间数据在变，快照不一致；加锁则主线程阻塞。
- 另开线程遍历：同样要和主线程共享数据结构，需要加锁或做 MVCC。
- **fork 子进程**：子进程拿到 fork 那一刻的内存镜像，操作系统的写时复制（COW）保证父进程的后续修改不影响子进程。

**选择**：fork。8.12.2 里的入口是 [`rdbSaveBackground`](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/rdb.c#L2352-L2372)，它调用 [`redisFork`](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L7904-L7948)，子进程里执行 `rdbSave`，完成后通过 `sendChildCowInfo` 把 COW 用量报回父进程。antirez 2012 年描述过这样做的另一个好处：RDB 由子进程从内存镜像中只追加地生成，先写临时文件，fsync 后再用原子的 `rename(2)` 替换目标文件，所以 RDB 文件不会写坏（[Redis persistence demystified](http://oldblog.antirez.com/post/redis-persistence-demystified.html)）。

**代价**：

- **fork 本身在主线程里完成，耗时随内存增长**。`redisFork` 把耗时记在 `server.stat_fork_time`，通过 `INFO` 的 `latest_fork_usec` 暴露（[server.c#L7947](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L7947)）。Redis 官方的延迟文档解释了原因：fork 要复制页表，24 GB 的实例页表约 48 MB；文档还给了一张实测表，例如物理机（Xeon 2.27GHz）6.9 GB RSS fork 用 62 ms（每 GB 9 ms），VMware 虚拟机每 GB 12.8 ms，EC2 老一代 Xen 实例每 GB 239.3 ms，Linode（Xen）每 GB 424 ms（[Diagnosing latency issues › Fork time in different systems](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/)）。这张表页面上没有注明测量日期，提到的是 EC2 老实例类型，数字偏旧，只能当量级参考。
- **写得越多，COW 复制的页越多**，峰值内存可能接近翻倍。Redis 在 `INFO` 里提供 `rdb_last_cow_size`、`current_cow_size` 让运维观察（[server.c#L7002-L7017](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L7002-L7017)）。
- **透明大页会放大 COW**。启动自检 `checkTHPEnabled` 的注释写着："When they are this can cause copy-on-write logic to consume much more memory and reduce performance during forks."，检测到 THP 为 `always` 时报错 "This will create latency and memory usage issues with Redis."（[syscheck.c#L146-L147、L161-L162](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/syscheck.c#L146-L162)）。延迟文档给出了机制：fork 后父子进程共享大页，几轮事件循环写到几千个页，就会 "causing the copy on write of almost the whole process memory"（[同上文档](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/)）。

#### AOF：write 在主线程，fsync 在 bio 线程

antirez 把一次写入到落盘拆成五步：客户端内存 → 服务器内存 → 内核缓冲（`write(2)` 返回）→ 磁盘缓存 → 物理介质。他的结论是：只防进程崩溃，第 3 步完成就算安全；要防断电，得到第 5 步（[persistence demystified](http://oldblog.antirez.com/post/redis-persistence-demystified.html)）。AOF 的三种 fsync 策略，就是在第 3 步和第 5 步之间选位置。

Redis 的做法是：**每轮事件循环末尾，主线程做一次 `write(2)`；fsync 交给 `bio_aof` 线程**。顺序写在 `beforeSleep` 里，注释说明了为什么必须先写 AOF 再发回复：

```c
    /* Write the AOF buffer on disk,
     * must be done before handleClientsWithPendingWrites and
     * sendPendingClientsToIOThreads, in case of appendfsync=always. */
    if (server.aof_state == AOF_ON || server.aof_state == AOF_WAIT_REWRITE)
        flushAppendOnlyFile(0);
    ...
    /* Handle writes with pending output buffers. */
    handleClientsWithPendingWrites();
    ...
    /* Let io thread to handle its pending clients. */
    sendPendingClientsToIOThreads();
```
<small>[src/server.c#L2096-L2155](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L2096-L2155)（节选）</small>

`everysec` 下，如果上一次后台 fsync 还没结束，主线程不会硬写，而是把 `write(2)` 最多推迟两秒（这期间回复照常发出，数据只在用户态的 `aof_buf` 里）：

```c
    if (server.aof_fsync == AOF_FSYNC_EVERYSEC && !force) {
        /* With this append fsync policy we do background fsyncing.
         * If the fsync is still in progress we can try to delay
         * the write for a couple of seconds. */
        if (sync_in_progress) {
            if (server.aof_flush_postponed_start == 0) {
                /* No previous write postponing, remember that we are
                 * postponing the flush and return. */
                server.aof_flush_postponed_start = server.mstime;
                return;
            } else if (server.mstime - server.aof_flush_postponed_start < 2000) {
                /* We were already waiting for fsync to finish, but for less
                 * than two seconds this is still ok. Postpone again. */
                return;
            }
            /* Otherwise fall through, and go write since we can't wait
             * over two seconds. */
            server.aof_delayed_fsync++;
            serverLog(LL_NOTICE,"Asynchronous AOF fsync is taking too long (disk is busy?). ...");
```
<small>[src/aof.c#L1482-L1500](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/aof.c#L1482-L1500)</small>

为什么要推迟？antirez 的解释是：后台线程正在对同一个 fd 做 fsync 时，主线程再 `write(2)` 可能被阻塞（[persistence demystified](http://oldblog.antirez.com/post/redis-persistence-demystified.html)）。推迟写是为了**保护主线程**，代价是持久性窗口变宽。

`write(2)` 之后的 fsync 还有一层跳过逻辑：

```c
    } else if (server.aof_fsync == AOF_FSYNC_EVERYSEC &&
               server.mstime - server.aof_last_fsync >= 1000) {
        if (!sync_in_progress) {
            aof_background_fsync(server.aof_fd);
            server.aof_last_incr_fsync_offset = server.aof_last_incr_size;
        }
        server.aof_last_fsync = server.mstime;
    }
```
<small>[src/aof.c#L1643-L1650](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/aof.c#L1643-L1650)</small>

后台 fsync 还在跑时，这一轮不再投递新的 fsync，但 `aof_last_fsync` 照样更新，下一次尝试要再等 1 秒。所以磁盘慢时，一条已写入内核的数据要等"正在跑的那次 fsync 结束 → 下一个整秒的检查点 → 新一次 fsync 完成"。【推断】依据上面这段代码：落盘延迟约为 fsync 耗时再加 1 秒的量级，最坏接近两次 fsync 耗时之和再加 1 秒，随磁盘变慢而增长，没有固定上限。

antirez 2012 年写的是"in the worst case, within 2 seconds everything you write is going to be committed to the operating system buffers and transfered to the disk"，总结里是"It guarantees that write(2) and fsync(2) are performed within two seconds"（[persistence demystified](http://oldblog.antirez.com/post/redis-persistence-demystified.html)）。对照 8.12.2 的代码，这个 2 秒能兜住的是 `write(2)`：两秒到了就强制写进内核缓冲。fsync 只保证"被尝试"，不保证"已完成"，数据真正到达磁盘的时间取决于磁盘。

#### 三种策略的故障模型

下表区分两类故障：**进程崩溃**（内核还在，内核缓冲里的数据会被刷盘）和**断电或内核崩溃**（只有落到介质上的数据还在）。"已确认"指客户端收到了 OK。

| 策略 | 回复前完成到哪一步 | 进程崩溃时丢什么 | 断电/内核崩溃时丢什么 | 出处 |
|---|---|---|---|---|
| `always` | write + fsync（第 5 步，前提是磁盘如实执行 fsync） | 不丢已确认写入 | 不丢已确认写入；fsync 失败时 Redis 直接退出。**例外**：`no-appendfsync-on-rewrite yes` 且有子进程在做 BGSAVE/AOF 重写时，fsync 被跳过，退化为 `no` | [aof.c#L1619-L1642](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/aof.c#L1619-L1642)；antirez 2012 |
| `everysec`（默认） | 通常是 write（第 3 步），"but this is not guaranteed" | 通常不丢；后台 fsync 拖慢、write 被推迟时，最多丢约 2 秒的已确认写入（它们还在用户态 `aof_buf`） | 通常丢约 1 秒；磁盘慢时约为 fsync 耗时再加 1 秒，没有固定上限（见上文代码分析，【推断】） | [aof.c#L1482-L1500、L1643-L1650](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/aof.c#L1482-L1650)；antirez 2012 |
| `no` | write（第 3 步） | 不丢已确认写入 | 丢掉内核尚未刷盘的部分；antirez 2012 写的是"every 30 seconds in most Linux systems" | antirez 2012 |

四条补充：

- **`no-appendfsync-on-rewrite`**。这个开关默认 `no`。设为 `yes` 时，只要有子进程在跑，`flushAppendOnlyFile` 在 `try_fsync` 处直接返回，连 `always` 分支都走不到（[aof.c#L1620-L1623](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/aof.c#L1620-L1623)）。`redis.conf` 的说法是 `the durability of Redis is the same as "appendfsync no"`，"possible to lose up to 30 seconds of log in the worst scenario (with the default Linux settings)"（[redis.conf#L1612-L1632](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/redis.conf#L1612-L1632)）。开了它，"`always` 不丢"就不成立。
- **这张表只讲单机**。主从之间是异步复制，主节点回复 OK 时副本未必收到。官方文档写明："because Redis uses asynchronous replication it is not possible to ensure the replica actually received a given write, so there is always a window for data loss"；即使用 `WAIT`，"acknowledged writes can still be lost during a failover"（[Redis replication](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/)）。主节点挂掉、副本被提升时，已确认的写入可能丢失，与 fsync 策略无关。
- `always` 并不是每条命令一次 fsync。antirez 称之为 group commit：同一轮事件循环里所有写命令合并成一次 write+fsync，再统一回复（[persistence demystified](http://oldblog.antirez.com/post/redis-persistence-demystified.html)）。这又是单线程事件循环的副产品：一轮循环天然就是一个批次。
- 表中"不丢已确认写入"只对**等回复再发下一条**的客户端严格成立。antirez 同文指出，pipelining 的客户端放弃了逐条确认，写和 fsync 发生在返回事件循环时。

### 4.3 删除：lazyfree 与 UNLINK

**问题**：释放一个含数百万元素的对象要在主线程里循环数秒（见引子）。

**备选与过程**（全部出自 [Lazy Redis is better Redis](http://antirez.com/news/93)）：

1. **渐进式释放**：先把对象挂到链表上，定时器每次释放一点，比如每毫秒 1000 个元素。antirez 先实现了这一版。问题是如果释放速度跟不上 `SADD` 的写入速度，内存会无限增长；他加了自适应逻辑，但"when the lazy free cycle was very busy, operations per second were reduced to around 65% of the norm"。
2. **后台线程释放**：更简单，也更快。但当时有个大障碍："The internal design was totally biased towards sharing objects around."（`SUNIONSTORE` 的结果集合与源集合共享对象，客户端输出缓冲也引用共享对象。）对象被多处引用，就没法安全地交给另一个线程释放。

**选择**：先花几周把所有聚合类型改成直接用 SDS 字符串、不再共享 `robj`（antirez："~800 highly bug sensitive lines changed in the course of multiple weeks"），再把 lazyfree 改为线程化，并**删掉渐进式实现**。这批 commit 从 `0c05436ce`（2015-07-30，"Lazyfree: a first implementation of non blocking DEL."）开始，随 Redis 4.0 发布：

> "Lazy freeing of keys. Redis is now able to delete keys in the background in a different thread without blocking the server. The new `UNLINK` command is the same as `DEL` but working in a non blocking way."
> ——[Redis 4.0 Release Notes](https://github.com/redis/redis/blob/4.0.0/00-RELEASENOTES)

8.12.2 里的判断逻辑很短：

```c
#define LAZYFREE_THRESHOLD 64
...
/* Free an object, if the object is huge enough, free it in async way. */
void freeObjAsync(robj *key, robj *obj, int dbid) {
    size_t free_effort = lazyfreeGetFreeEffort(key,obj,dbid);
    /* Note that if the object is shared, to reclaim it now it is not
     * possible. This rarely happens, however sometimes the implementation
     * of parts of the Redis core may call incrRefCount() to protect
     * objects, and then call dbDelete(). */
    if (free_effort > LAZYFREE_THRESHOLD && obj->refcount == 1) {
        atomicIncr(lazyfree_objects,1);
        bioCreateLazyFreeJob(lazyfreeFreeObject,1,obj);
    } else {
        decrRefCount(obj);
    }
}
```
<small>[src/lazyfree.c#L131-L225](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/lazyfree.c#L131-L225)（节选）</small>

两个细节体现了第 2 节的核心规则：

- **`refcount == 1` 才异步**。只有确定没有别处引用、已经与数据集脱钩的对象才能交给别的线程。
- **小对象直接同步释放**。源码注释："If the value is composed of a few allocations, to free in a lazy way is actually just slower..."（[lazyfree.c#L126-L130](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/lazyfree.c#L126-L130)）。投递任务本身有开销。

**为什么不直接把 DEL 改成异步？** antirez："the default is the same, since DEL in Redis means: reclaim memory now. I didn't like the idea of changing that."（[news/93](http://antirez.com/news/93)）语义不变，新增一个名字说清楚行为的命令。到 8.12.2，`lazyfree-lazy-user-del` 等开关默认仍是 `no`（[redis.conf#L1402-L1419](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/redis.conf#L1402-L1419)）。

**代价**：

- 内存回收变成异步：`UNLINK` 返回时内存还没还回去。紧贴 `maxmemory` 运行的实例可能因此多触发淘汰。【推断】依据：释放在 bio 线程里排队进行，主线程看到的 `used_memory` 会滞后下降。
- 为了线程化，聚合类型不再共享对象，有些场景内存变多。antirez 认为整体反而更省："Redis is now more memory efficient since there are no robj structures around in the implementation of the data structures"（[news/93](http://antirez.com/news/93)）。
- `KEYS`、`SMEMBERS` 这类**慢在执行本身**的命令，lazyfree 帮不上忙。它只解决"释放"这一种慢。

### 4.4 I/O 线程第一代（Redis 6.0）：扇出-汇合

**问题**：在小请求、高连接数的负载下，主线程的大部分时间花在 `read`/`write` 系统调用和协议解析上，CPU 成了瓶颈。

**备选**：

- **开多个实例 + Cluster**：antirez 2019 年 2 月的首选方案（[news/126](http://antirez.com/news/126)）。代价是运维复杂度，客户端要支持 Cluster 协议，跨 slot 的多 key 操作受限。
- **I/O 线程化，执行仍在主线程**：antirez 2015 年就设想过："it is finally possible to implement threaded I/O in Redis … we'll have a global lock only when accessing the database, but the clients read/write syscalls and even the parsing of the command the client is sending, can happen in different threads."（[news/93](http://antirez.com/news/93)）。但 2019 年 2 月他又明确否定了这条路："I/O threading is not going to happen in Redis AFAIK"（[news/126](http://antirez.com/news/126)）。最终交付的正是它，见第 7 节"转向二"。
- **多线程执行命令**：没有进入候选。antirez 同期想要的是另一个方向，慢操作线程化，靠模块的全局锁（以及设想中的键级锁）让少数慢命令在别的线程里跑（[news/126](http://antirez.com/news/126)），仍然是"一次一个线程碰数据集"。

**选择**：Redis 6.0 引入可选的 I/O 线程。6.0 版 `redis.conf` 的说明值得完整读一遍：

> "Using I/O threads it is possible to easily speedup two times Redis without resorting to pipelining nor sharding of the instance. By default threading is disabled, we suggest enabling it only in machines that have at least 4 or more cores, leaving at least one spare core. … When I/O threads are enabled, we only use threads for writes … Usually threading reads doesn't help much."
> ——[redis.conf（6.0.0）THREADED I/O 一节，L972-L1007](https://github.com/redis/redis/blob/17dfd7cabbf7954f92b7a1243d4bb27fee5d4500/redis.conf#L972-L1007)

实现方式是**扇出-汇合**：主线程把待读的客户端按序号分给各 I/O 线程，自己也处理一份，然后**忙等**所有线程完成，再串行执行命令：

```c
    io_threads_op = IO_THREADS_OP_READ;
    for (int j = 1; j < server.io_threads_num; j++) {
        int count = listLength(io_threads_list[j]);
        io_threads_pending[j] = count;
    }

    /* Also use the main thread to process a slice of clients. */
    listRewind(io_threads_list[0],&li);
    while((ln = listNext(&li))) {
        client *c = listNodeValue(ln);
        readQueryFromClient(c->conn);
    }
    listEmpty(io_threads_list[0]);

    /* Wait for all the other threads to end their work. */
    while(1) {
        unsigned long pending = 0;
        for (int j = 1; j < server.io_threads_num; j++)
            pending += io_threads_pending[j];
        if (pending == 0) break;
    }
```
<small>[6.0.0 src/networking.c#L3112-L3133](https://github.com/redis/redis/blob/17dfd7cabbf7954f92b7a1243d4bb27fee5d4500/src/networking.c#L3112-L3133)</small>

I/O 线程这一侧也是忙等：`IOThreadMain` 用一个最多一百万次的空循环轮询 `io_threads_pending[id]`（[6.0.0 networking.c#L2878-L2882](https://github.com/redis/redis/blob/17dfd7cabbf7954f92b7a1243d4bb27fee5d4500/src/networking.c#L2878-L2882)）。

**代价**（以下三条是 Redis 团队 2024 年在 [PR #13695](https://github.com/redis/redis/pull/13695) 里对第一代的总结）：

1. "The main thread is blocked during IO thread read/write operations and must wait for all IO threads to complete their current tasks before it can continue execution." 主线程在汇合点等最慢的那个线程。
2. "When the number of clients and requests increases moderately, it causes all IO threads to reach full CPU utilization due to the busy wait mechanism … This makes it challenging for us to determine which part of Redis has reached its bottleneck." 忙等让 CPU 指标失真。
3. 与 TLS 和 `io-threads-do-reads` 同时开启时，断开连接可能导致同一客户端被分给多个 I/O 线程，引发竞态（issue [#12540](https://github.com/redis/redis/issues/12540)）。

### 4.5 I/O 线程第二代（Redis 8.0+）：每线程一个事件循环

**选择**：[PR #13695](https://github.com/redis/redis/pull/13695)（"Async IO Threads"，2024-12-23 合入，commit `64a40b20d`），随 Redis 8.0 发布。PR 描述的 Implementation › Overall 一节开头重申了底线：

> "As before, we did not change the fact that all client commands must be executed on the main thread, because Redis was originally designed to be single-threaded, and processing commands in a multi-threaded manner would inevitably introduce numerous race and synchronization issues. But now each IO thread has independent event loop."

新设计的要点：

- **client 绑定到线程**。主线程 accept 后，把连接分给当前客户端最少的 I/O 线程（[`assignClientToIOThread`](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/iothread.c#L351-L376)），并从主线程事件循环里解绑。
- **I/O 线程只解析，不执行**。解析出完整命令后，打个标记，把 client 放进队列交给主线程：

```c
            /* If we are in the context of an I/O thread, we can't really
             * execute the command here. All we can do is to flag the client
             * as one that needs to process the command. */
            if (c->running_tid != IOTHREAD_MAIN_THREAD_ID) {
                c->io_flags |= CLIENT_IO_PENDING_COMMAND;
                enqueuePendingClientsToMainThread(c, 0);
                break;
            }

            /* We are finally ready to execute the command. */
            if (processCommandAndResetClient(c) == C_ERR) {
```
<small>[src/networking.c#L3983-L3993](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/networking.c#L3983-L3993)</small>

  这几行是全文最直接的证据：**即使身处 I/O 线程、命令已经解析完毕，代码也拒绝在这里执行**。

- **队列加事件通知，取代忙等**。每个 I/O 线程和主线程之间有一对队列，用 mutex 保护，用基于 `eventfd` 或 `pipe` 的 notifier 唤醒对方（PR #13695 "Event-notified client queue" 一节；[iothread.c#L31-L49](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/iothread.c#L31-L49)）。主线程在 [`processClientsFromIOThread`](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/iothread.c#L628-L700) 里逐个取出 client，先把 `running_tid` 设为主线程，再执行。
- **读也总是线程化**。8.0 Release Notes："`io-threads-do-reads` is no longer effective. The new I/O threading implementation always use threads for both reads and writes"（[8.0.0 00-RELEASENOTES#L232](https://github.com/redis/redis/blob/e91a340e241cf0abe3c6a0c254214fbe4aa1d95f/00-RELEASENOTES#L232)）。对照 6.0 配置文件里的"Usually threading reads doesn't help much"，这本身就是一次修正。8.12.2 的 `redis.conf` 把"speedup two times"改成了"speedup several times"，建议线程数从"8 核用 6 个"改成"8 核用 7 个"（[redis.conf#L1421-L1449](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/redis.conf#L1421-L1449)）。【未知】"several times"对应的官方基准数据我没有找到。

**代价**：复杂度从"忙等"转移到了"跨线程访问 client"。

- **一批客户端必须留在主线程**。[`isClientMustHandledByMainThread`](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/iothread.c#L293-L340) 列出了 pubsub、monitor、阻塞中、client tracking、Lua 调试等类型，原因是"main thread may directly write them a reply when conditions are met"（同函数上方注释）。主从复制连接要等全量同步完成才能交给 I/O 线程。
- **主线程要碰某个 client 时，先暂停它所在的 I/O 线程**。`CLIENT LIST`、改 `maxclients`、ACL 变更踢人、`clientsCron` 都要这样做。PR 给出了数据："`pauseIOThread` is highly efficient, allowing the main thread to execute nearly 200,000 operations per second during stress tests. Similarly, `pauseAllIOThreads` with 8 IO threads can handle up to nearly 56,000 operations per second." `clientsCron` 为了不一次停掉全部线程，改成每次最多暂停 8 个分批处理（PR #13695）。
- 新增了一套 `io_flags`，避免 I/O 线程和主线程同时改 `client->flags`（PR #13695 "Thread safety" 一节）。

这些代价有一个共同点：**都花在 client 和连接上，没有一项花在数据集上**。I/O 线程从不碰数据集，任一时刻碰数据集的仍只有一个线程，所以不需要为数据结构设计任何并发方案。

---

## 5. 源码下钻与实验

### 5.1 跟一条 SET 走一遍（8.12.2，io-threads=4）

1. I/O 线程的事件循环发现 socket 可读，调用 `readQueryFromClient`（[networking.c#L4036](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/networking.c#L4036)）读入 query buffer。
2. `processInputBuffer`（[networking.c#L3831](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/networking.c#L3831)）解析出 `SET k v`。因为 `running_tid` 不是主线程，打上 `CLIENT_IO_PENDING_COMMAND`，调用 `enqueuePendingClientsToMainThread`（[networking.c#L3983-L3990](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/networking.c#L3983-L3990)）。
3. I/O 线程攒到一批或进入睡眠前，把队列并入主线程的 pending 队列；仅当主线程没在运行、且队列原本为空时才触发 notifier，避免无谓唤醒（[iothread.c#L31-L49](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/iothread.c#L31-L49)）。
4. 主线程被唤醒（或在 `beforeSleep` 里主动检查），进入 `processClientsFromIOThread`，把 `c->running_tid` 设为主线程（[iothread.c#L664-L665](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/iothread.c#L664-L665)），调用 `processPendingCommandAndInputBuffer`（[iothread.c#L688-L700](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/iothread.c#L688-L700)）。
5. 经过 `processCommand`（[server.c#L4760](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L4760)）的 ACL、OOM、集群重定向等检查，进入 `call()`，在 [server.c#L4321](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L4321) 执行 `c->cmd->proc(c)`，也就是 `setCommand`。这是整条路径上**唯一修改数据集**的一步。执行结束后，`call()` 调用 `alsoPropagateEx` 把命令放进待传播队列 `server.also_propagate`（[server.c#L4473](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L4473)），此时还没写 AOF。`call()` 末尾的 `afterCommandEx` → `postExecutionUnitOperationsEx` 调用 `propagatePendingCommands`（[server.c#L4064](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L4064)、[L4139](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L4139)），它逐条调用 `propagateNow`，后者在 [server.c#L3881](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L3881) 用 `feedAppendOnlyFile` 把命令追加到 `server.aof_buf`，并喂给副本。
6. 本轮循环进入 `beforeSleep`：先 `flushAppendOnlyFile`，再处理待写回复，最后 `sendPendingClientsToIOThreads` 把 client 交回（[server.c#L2096-L2155](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L2096-L2155)）。
7. I/O 线程收到 client，调用 `writeToClient`（[networking.c#L2974](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/networking.c#L2974)）把 `+OK` 写回 socket。

### 5.2 实验：亲眼看到"一条慢命令挡住所有人"

> **实测环境**：Apple M4 Pro（14 核）、24 GB 内存、macOS 27.3；Redis `8.12.2`（`048c952b`），`make` 默认参数编译；服务端与压测客户端在同一台机器，走回环网卡；关闭 RDB 与 AOF。实测日期 2026-12-31。
>
> 延迟探针不是 `redis-cli --latency`，而是一个 Python 脚本：另开一条连接，发一次 `PING`、等到回复、睡 1ms，再发下一次，记录往返时间，持续 4 秒，删除命令在第 1.5 秒发出。每组跑 3 次。
>
> 脚本都在本文旁边的 `redis-exp/` 目录：`probe.py`（延迟探针）、`run.sh`（实验 A/B，自动跑 3 轮 DEL 与 UNLINK）、`io.sh`（实验 C）。下面的命令与脚本里实际执行的一致。

```bash
# 环境：见上方实测环境说明
git clone https://github.com/redis/redis.git && cd redis
git checkout 048c952b2e2625af56ed152431a18556804a322d
make -j"$(nproc 2>/dev/null || sysctl -n hw.ncpu)"
cd src

# 实验 A / B（run.sh 的主干）
./redis-server --port 6390 --save "" --appendonly no --daemonize yes
./redis-cli -p 6390 CONFIG SET slowlog-log-slower-than 1000
# 造一个 500 万成员的集合（每批 5000 个，避开 Lua unpack 的 8000 栈槽上限）
./redis-cli -p 6390 EVAL "for i=1,5000000,5000 do local t={} for j=i,i+4999 do t[#t+1]=j end redis.call('SADD','big',unpack(t)) end return redis.call('SCARD','big')" 0
python3 -I /path/to/redis-exp/probe.py 6390 4 &   # 换成 redis-exp/ 的实际路径
sleep 1.5; ./redis-cli -p 6390 DEL big          # 实验 A；重建后换成 UNLINK big 即实验 B
./redis-cli -p 6390 INFO memory | grep -E 'used_memory_human|lazyfree_pending_objects'
./redis-cli -p 6390 SLOWLOG GET 1

# 实验 C（io.sh 的主干）：io-threads 取 1 / 4 / 8，各跑 3 次
./redis-server --port 6391 --save "" --appendonly no --io-threads 4 --daemonize yes
./redis-benchmark -p 6391 -t set,get -n 2000000 -c 200 -P 1 --threads 6 -q
./redis-cli -p 6391 SHUTDOWN NOSAVE
```

**实验 A / B：删除一个 500 万成员的集合（约 198 MB）**

| | 删除命令自身耗时（SLOWLOG） | 同期 PING 最大延迟 | 同期 PING p99 | 删除返回瞬间的 `used_memory` |
|---|---|---|---|---|
| 空闲基线 | — | 16.3 ms | 1.69 ms | — |
| `DEL big` | 472 / 485 / 505 ms | **472 / 485 / 505 ms** | 2.2 / 1.4 / 2.3 ms | 1.4 MB（已释放） |
| `UNLINK big` | 未进 SLOWLOG（<1 ms） | **19 / 5 / 20 ms** | 1.7 / 1.4 / 1.7 ms | 约 194 MB，`lazyfree_pending_objects=1`；1 秒后降到 1.2 MB |

图注：`DEL` 那一行里，"命令耗时"和"别人的最大延迟"几乎相等，说明这半秒里主线程什么都没干，只在释放内存，所有其他客户端都在排队。`UNLINK` 把同样的释放工作交给 bio 线程，主线程的停顿从约 500 ms 降到与空闲基线同一量级。

两点要说明：
- p99 几乎不变，这是**探针的性质**，不是停顿的性质。探针是闭环的：发一个、等回复、再发下一个。4 秒约 2200 个样本，平时约 1.8 ms 发一个。主线程卡住的那半秒里，探针也卡在同一个请求上，本该发出的约 270 个请求根本没发，于是这半秒在样本里只留下一个点，影响不到 p99。这叫协调遗漏（coordinated omission）：被测系统变慢时，闭环的测量方会跟着放慢发送，正好把最坏的那段时间漏掉。真实业务的请求按自己的节奏到达，不会因为 Redis 卡住就不来。【推断】按固定节奏补算（或改用开环压测工具），这约 270 个请求会分别排队 0–500 ms，占全部样本的一成左右，p99 会落到 400 ms 以上。所以这张表的 p99 列不能用来说明"线上 p99 看不到停顿"，只能说明"闭环探针的 p99 看不到"，读这类数据要看 max。
- 空闲基线的 max 有 16 ms，来自 macOS 调度和 Python 探针自身的抖动，不是 Redis。`UNLINK` 的 5–20 ms 落在这个噪声范围内。

**实验 C：I/O 线程开与关**

`redis-benchmark -t set,get -n 2000000 -c 200 -P 1 --threads 6`，单位：万次/秒，每组 3 次。

| `io-threads` | SET | GET |
|---|---|---|
| 1（关闭） | 10.3 / 9.3 / 10.9 | 10.2 / 10.4 / 11.9 |
| 4 | 12.9 / 12.0 / 13.0 | 13.3 / 11.2 / 13.2 |
| 8 | 12.4 / 12.0 / 12.4 | 11.3 / 11.7 / 12.5 |

图注：开 4 个 I/O 线程，吞吐提升约 20%，再加到 8 个没有继续提升。8.12.2 的 redis.conf 写的是"speedup several times"（[redis.conf#L1431](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/redis.conf#L1431)；6.0 时写的是"two times"），本机结果远低于这个说法。

**为什么提升这么小**：我在同样配置下另跑了一次 SET 压测（`redis-benchmark -t set -n 4000000 -c 200 -P 1 --threads 6`，端口 6393，不在 io.sh 里），压测进行到第 5 秒左右用 `ps -M -p <pid>` 看了各线程的 CPU（macOS 的 `%CPU` 是近期平均值，只取了这一个采样点，属于粗测）：

| | Redis 主线程 | Redis I/O 线程 | redis-benchmark 的 6 个线程 | 这次的 SET 吞吐 |
|---|---|---|---|---|
| `io-threads=1` | 99.3%（另一次 5 个采样点在 97.5%–100%），累计 CPU 时间里约 87% 是内核态 | — | 各约 98%，几乎全是内核态 | 12.0 万/秒 |
| `io-threads=4` | 71.7% | 3 个，各约 60% | 各约 98%–100% | 13.5 万/秒 |

这组数字说明两件事。第一，`io-threads=1` 时 Redis 主线程确实跑满了一个核，而且大部分时间花在内核态，也就是系统调用和回环网络栈上，符合 redis.conf 说的开 I/O 线程的前提（"with Redis instances being able to use a quite big percentage of CPU time"）。第二，压测客户端的 6 个线程在两种配置下都接近 100%。开到 4 个 I/O 线程后，Redis 主线程降到约 72%，服务端有了余量，客户端仍然顶满。【推断】开 I/O 线程后的上限来自压测客户端和同机的回环网络栈，不是 Redis。也就是说，`io-threads=1` 时 Redis 主线程是瓶颈之一，这正是开 I/O 线程的理由；开了之后，瓶颈移到了客户端，本机测不出 I/O 线程的上限。所以这组数字只能说明"在这台机器上开 I/O 线程有效但不显著"，**不能**拿来否定官方的"several times"。要复现官方结论，应当把客户端放到另一台机器上，或者给客户端更多的核和连接。

**动手前先写下你的预测**：A 的 max 延迟大致与什么成正比？B 的 `UNLINK` 返回时，`INFO memory` 里的 `used_memory` 立刻下降了吗？`lazyfree_pending_objects` 是多少？C 在本机回环（loopback）上的提升，会比跨机器测试大还是小？开 I/O 线程后，瓶颈会转移到哪里？

---

## 6. 取舍与代价总表

| 得到 | 放弃 |
|---|---|
| 命令天然原子，`MULTI/EXEC`、Lua 不需要锁 | 一条慢命令挡住所有客户端 |
| 数据结构实现简单，不需要并发版本 | 单实例只能用一个核执行命令 |
| 一轮事件循环就是一批，`always` 可以 group commit | `everysec` 在磁盘慢时持久性窗口随 fsync 耗时变宽，没有固定上限；`no-appendfsync-on-rewrite yes` 时重写期间退化为 `no` |
| fork 拿到一致快照，无需加锁 | fork 耗时随内存增长；COW 可能让内存峰值接近翻倍 |
| 扩展靠多实例 shared-nothing，各实例互不干扰 | 跨 slot 多 key 操作受限，运维成本上升 |
| I/O 线程只碰字节，数据集不需要细粒度锁 | 特殊客户端留在主线程；跨线程操作 client 需要暂停 I/O 线程 |

**失败模式**（前三条直接来自单线程执行）：

- **慢命令**：`KEYS *`、大集合全量读取、长 Lua 脚本。Redis 自带 `SLOWLOG` 和 `LATENCY` 子系统来定位，`aof-fsync-always` 就是 `latencyAddSampleIfNeeded` 记录的事件之一（[aof.c#L1638-L1639](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/aof.c#L1638-L1639)）。
- **大 key 删除与过期**：开启 `lazyfree-lazy-expire` / `lazyfree-lazy-eviction` 前，过期和淘汰触发的删除仍在主线程同步执行。8.12.2 这些开关默认为 `no`。
- **fork 卡顿**：大实例做 BGSAVE 或 AOF 重写时，`latest_fork_usec` 飙高。
- **rehash 引起的内存突增**：线上案例见美团《[Redis Rehash 机制的探索和实践](https://tech.meituan.com/2018/07/27/redis-rehash-practice-optimization.html)》（2018-07-27）。

---

## 7. 演进与修正：一条时间线

| 日期 | 事件 | 出处 |
|---|---|---|
| 2009-03-22 | 第一个 commit，已包含 `ae.c` 事件循环 | commit `ed9b544e1` |
| 2010-01 | 为 Virtual Memory 实现 I/O 线程：主线程通过任务队列把换入换出交给线程 | commits `996cb5f70`（2010-01-10）、`a69a0c9c3`；[Redis Virtual Memory: the story and the code](http://oldblog.antirez.com/post/redis-virtual-memory-story.html)，2010-02-03 |
| 至迟 2011-06-25 | 官方文档 VM 页加上弃用说明："We found that using VM has several disadvantages and problems. In the future of Redis we want to simply provide the best in-memory database … without considering at least for now the support for databases bigger than RAM." | [redis-doc topics/virtual-memory.md](https://github.com/redis/redis-doc/blob/41c5a104731e74f9bb47cd8a115a4799e5bb07ea/topics/virtual-memory.md)；antirez 的 commit `ef44def`（2011-06-25）修改过这段话 |
| 2011-09-13 | 加入 `bio.c`，后台线程处理 close 与 fsync | commit `02925dd96` |
| 2011-10 | Redis 2.4："VM deprecated. Still supported but with a big warning... don't use it." | [2.4 Release Notes](https://github.com/redis/redis/blob/2.4.0/00-RELEASENOTES) |
| 2012-10 | Redis 2.6："Virtual Memory removed (was deprecated in 2.4)" | [2.6 Release Notes](https://github.com/redis/redis/blob/2.6.0/00-RELEASENOTES) |
| 2015-07-30 | lazyfree 首个 commit；先做渐进式，后改为线程化 | commit `0c05436ce`；[news/93](http://antirez.com/news/93) |
| 2017-07 | Redis 4.0 发布 `UNLINK`、`FLUSHALL ASYNC` | [4.0 Release Notes](https://github.com/redis/redis/blob/4.0.0/00-RELEASENOTES) |
| 2019-02-21 | antirez："I/O threading is not going to happen in Redis AFAIK"；同文表示想要"slow operations threading" | [news/126](http://antirez.com/news/126) |
| 2019-03-25 | "Threaded IO" 系列 commit，2019-05-06 合入主线 | commits `a2dbd9bd9`、`ea35a81c4` 等 |
| 2020-04-30 | Redis 6.0.0 发布，Threaded I/O 默认关闭，读线程化可选 | tag `6.0.0`；[news/132](http://antirez.com/news/132)；[6.0.0 redis.conf#L972-L1007](https://github.com/redis/redis/blob/17dfd7cabbf7954f92b7a1243d4bb27fee5d4500/redis.conf#L972-L1007) |
| 2024-12-23 | PR #13695 合入：每个 I/O 线程独立事件循环，读写总是线程化 | commit `64a40b20d` |
| 2025-05-02 | Redis 8.0 GA，发布新 I/O 线程实现 | [8.0.0 Release Notes](https://github.com/redis/redis/blob/e91a340e241cf0abe3c6a0c254214fbe4aa1d95f/00-RELEASENOTES) |

> oldblog 两篇的日期印在页面上（"Originally published on oldblog.antirez.com on 3 February 2010 / 26 March 2012"）；tag 与 commit 日期来自 git。

这条时间线里有三次值得细看的转向。

**转向一：VM 的 I/O 线程被整体放弃（2010–2012）**。2010 年的 VM 用线程做磁盘换入换出，antirez 当时特意只让 VM 的 I/O 线程化，"to make the implementation simpler and self contained (that is, outside the VM subsystem, no synchronization problems at all)"（[VM 一文](http://oldblog.antirez.com/post/redis-virtual-memory-story.html)）。即使这样，后续 commit 里仍能看到线程带来的问题：`76b7233ad`（2010-01-20）修复了 I/O 线程与 BGSAVE 互相等待的死锁，`0e5441d81`（2010-07-22）"don't use object sharing inside I/O threads, as a fix for a well known instability of VM introduced with the new object sharing code"。

VM 两年后被删除。官方给出的理由是产品方向，不是线程："We found that using VM has several disadvantages and problems. In the future of Redis we want to simply provide the best in-memory database … without considering at least for now the support for databases bigger than RAM."（[redis-doc VM 页](https://github.com/redis/redis-doc/blob/41c5a104731e74f9bb47cd8a115a4799e5bb07ea/topics/virtual-memory.md)，至迟 2011-06-25）。antirez 的 [Everything about Redis 2.4](http://oldblog.antirez.com/post/everything-about-redis-24.html) 也只说不再支持 VM "as already discussed many times"。"several disadvantages and problems"具体指什么，这两处都没展开，线程问题是否在其中【未知】。所以不能说 VM 是因为线程问题被删的。【推断】这段经历仍是"对象共享与线程不兼容"的一次早期教训：五年后 lazyfree 正是先清除对象共享，才敢把释放交给线程。依据是两件事指向同一个根因：`0e5441d81` 的提交说明，以及 [news/93](http://antirez.com/news/93) 对"biased towards sharing objects"的描述。

**转向二：从"I/O 线程化不会发生"到 Redis 6 发布 I/O 线程（2019 年 2 月 → 2020 年 4 月）**。这是一次真正的反转。news/126 拒绝的不是"多线程执行命令"，而是它自己定义的"I/O threading"："making the I/O, command parsing and so forth multi threaded"，并且明说"I/O threading is not going to happen in Redis AFAIK"（[news/126](http://antirez.com/news/126)，2019-02-21）。一个多月后（3 月 25 日）"Threaded IO"系列 commit 就出现了，Redis 6.0 交付的正是 I/O 与解析的线程化。

有一个细节：其中 `f468e653b`（"Threaded IO: implement handleClientsWithPendingWritesUsingThreads()"）的 author 日期是 **2017-10-24**，commit 日期是 2019-05-06。【推断】这说明线程化写的原型早在 2017 年就存在于某个分支，2019 年随其他 commit 一并合入。git 的 author 日期可以被 rebase 保留或修改，所以这只能说明"有一个 2017 年创作的改动"，不能证明当时的意图。【未知】antirez 在 2019 年 2 月到 3 月间为什么改变主意，我在他的博客和 6.0 发布文章（[news/131](http://antirez.com/news/131)、[news/132](http://antirez.com/news/132)）里都没找到解释，两篇只是把 Threaded I/O 列为新特性。

反转的是"要不要线程化 I/O"。没变的是命令执行：2015 年设想 I/O 线程时，antirez 就把它限定在"read/write syscalls and even the parsing"，数据库访问仍要串行（[news/93](http://antirez.com/news/93)）；2019 年他想要的"slow operations threading"也要靠全局锁或键级锁，一次只让一个线程拿到数据（[news/126](http://antirez.com/news/126)）；2020 年交付的 I/O 线程和 2024 年的 PR #13695 都把执行留在主线程。所以前文"network or memory bound"那句论证，被推翻的是它针对的 I/O 线程化结论；"任一时刻只有一个线程碰数据集"这条底线没受影响。

**转向三：读线程化从"没多大用"到"总是开启"（2020 → 2025）**。6.0 配置文件写着"Usually threading reads doesn't help much"，默认只线程化写。8.0 把 `io-threads-do-reads` 废弃，读写总是线程化。PR #13695 给出的原因不是"读其实有用"，而是第一代的同步模型本身有问题：忙等、主线程阻塞、TLS 下的竞态。【推断】在扇出-汇合模型下，线程化读的收益被汇合点的等待吃掉了；换成每线程独立事件循环后，读写都能与主线程并行，读线程化才划算。

---

## 8. 横向对照：同一个问题的四种答案

| 系统 | 谁执行命令 | 共享数据怎么保护 | 出处 |
|---|---|---|---|
| **Redis 8.x** | 客户端命令只在主线程执行；I/O 线程负责读写与解析 | 任一时刻只有一个线程碰数据集：主线程，或持 GIL 的模块线程 | PR #13695；[networking.c#L3983](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/networking.c#L3983-L3993)；[server.c#L2199](https://github.com/redis/redis/blob/048c952b2e2625af56ed152431a18556804a322d/src/server.c#L2199-L2205) |
| **Memcached** | N 个 worker 线程，各自一个 epoll 循环，各自执行 | 按哈希桶加 item lock；每个 LRU 一把锁；slab 有全局锁 | [doc/threads.txt](https://github.com/memcached/memcached/blob/79e35287df4cd9e410c3a160c2552ea40a335e2c/doc/threads.txt)（commit `79e3528`） |
| **KeyDB**（Redis 分支） | 多个 server 线程（`server-threads`，默认 2，推荐 4），每个线程跑一份 Redis 事件循环，网络 I/O 和解析并发 | 核心哈希表由**一把**自旋锁保护："Access to the core hash table is guarded by spinlock"；"Transactions hold the lock for the duration of the EXEC command"；模块用的 GIL "only acquired when all server threads are paused" | [KeyDB README#L314](https://github.com/Snapchat/KeyDB/blob/5e643e9a9c46e90057dd7b7f390318e4d74349ec/README.md#L314)、[#L71](https://github.com/Snapchat/KeyDB/blob/5e643e9a9c46e90057dd7b7f390318e4d74349ec/README.md#L71)（commit `5e643e9`） |
| **Dragonfly** | 多线程，键空间按线程分片，每个分片由一个线程独占 | shared-nothing；多 key 原子操作基于 VLL 论文实现事务框架 | [Dragonfly README#L217-L219](https://github.com/dragonflydb/dragonfly/blob/9759e073ca89dd099590ff443edafc907a87463e/README.md#L217-L219)（commit `9759e07`）；[df-share-nothing.md#L16-L17](https://github.com/dragonflydb/dragonfly/blob/d16195bfb7939e931bcff4abefd8bb3c1bca325e/docs/df-share-nothing.md#L16-L17)（commit `d16195b`） |

以上外部仓库链接都固定在 2026-12-31 访问时该文件的最后一个 commit。

读这张表的方式：**四个系统都在回答"多个执行者怎样安全地共享数据"**。

- **Memcached 用细粒度锁**。数据模型是不透明字节串，单 key 操作互不相干，锁可以按哈希桶划开。
- **KeyDB 用一把粗锁，结构上和 Redis 6/8 很接近**。它把 I/O 和解析并发化，访问数据集时所有线程抢同一把自旋锁，`EXEC` 整段持锁。所以 KeyDB 也是"任一时刻只有一个线程碰数据集"，区别在交接方式：Redis 把 client 排队交给固定的主线程，KeyDB 让每个线程抢锁后自己执行。KeyDB 的理由是："Because the hashtable access is extremely fast this lock has low contention"，"Most of the query time comes from parsing the REPL protocol and copying data to/from the network"（[README#L314-L316](https://github.com/Snapchat/KeyDB/blob/5e643e9a9c46e90057dd7b7f390318e4d74349ec/README.md#L314-L316)）。代价也写在 README 里："Because KeyDB uses spinlocks to reduce latency; making this too high will reduce performance"（[#L71](https://github.com/Snapchat/KeyDB/blob/5e643e9a9c46e90057dd7b7f390318e4d74349ec/README.md#L71)）。【推断】线程数开大反而变慢，是因为多个线程在同一把锁上自旋，CPU 空转。
- **Redis 和 Dragonfly 都不共享**，区别在于分片的位置。Redis 在**进程之间**分片（多实例、Cluster），单个进程内部只有一个执行者。Dragonfly 在**进程内部、线程之间**分片，所以单进程就能用满多核。代价是跨分片的多 key 操作需要专门的事务协议（VLL）。antirez 2015 年写过类似的判断："a threaded Redis with a share-nothing design, which is the only design that could easily outperform our single threaded one"（[news/93](http://antirez.com/news/93)）。Dragonfly 走的正是这条路。

Dragonfly 的 README 声称比单个 Redis 进程吞吐高 25 倍（"Dragonfly showed a 25X increase in throughput compared to a single Redis process, crossing 3.8M QPS"，[README#L79](https://github.com/dragonflydb/dragonfly/blob/9759e073ca89dd099590ff443edafc907a87463e/README.md#L79)）。这个数字来自 Dragonfly 官方，测试条件写在同一 README 里（AWS 实例、memtier_benchmark 参数）。比较的对象是**单个 Redis 进程**，没有和同机多个 Redis 实例或 Redis 8 的 I/O 线程对比。

---

## 9. 可迁移原则

> **原则 1｜找出必须串行的最小核心，其余全部外移**
> Redis 只保留"碰数据集"这一步串行（主线程，或持 GIL 的模块线程，一次一个），读写 socket、解析、释放、fsync、快照都挪了出去。
> - **适用**：共享状态复杂、单次操作很短、正确性比并行度重要（会话状态机、编辑器的文档模型、Agent 的对话状态）。
> - **不适用**：单次操作本身就重 CPU（复杂查询、大规模计算）。这时串行核心本身就是瓶颈，外移再多也没用。

> **原则 2｜先测清楚瓶颈，再决定并行哪一段**
> 2019 年 antirez 用"network or memory bound"否定 I/O 线程化，一年后 Redis 6 还是做了 I/O 线程；8.0 又因为忙等让 CPU 指标失真、"challenging for us to determine which part of Redis has reached its bottleneck"而重写（PR #13695）。同一个结论，瓶颈判断一变就被推翻。本文 5.2 节的粗测也是例子：开 I/O 线程后瓶颈从 Redis 主线程移到了压测客户端。
> - **适用**：任何"要不要加线程"的讨论。
> - **不适用**：瓶颈难以测量的早期原型。这时先选最简单的结构，等有数据了再改。

> **原则 3｜改行为时，新增名字，不改语义**
> `DEL` 依旧同步释放，新增 `UNLINK`；`lazyfree-lazy-*` 到 8.12.2 仍默认关闭。
> - **适用**：有存量用户、行为变化会让依赖"立即生效"的代码出错。
> - **不适用**：用户很少的早期产品。直接改默认值，比维护两套行为便宜。

> **原则 4｜要拿一致快照，可以借进程隔离，不必加锁**
> fork 加 COW 让子进程看到冻结的内存镜像，主线程照常服务。
> - **适用**：内存有余量、写入比例不高、需要定期全量快照。
> - **不适用**：写密集的大实例（COW 复制大量页，内存可能翻倍）、开启透明大页的环境、不支持 fork 的平台。

> **原则 5｜线程化之前，先消除对象共享**
> lazyfree 先花几周去掉聚合类型里的 `robj` 共享，才把释放交给后台线程（[news/93](http://antirez.com/news/93)）。VM 的 I/O 线程也因对象共享出过问题（commit `0e5441d81`）；VM 最终被删的官方理由是产品方向，与线程的关系【推断】，见第 7 节。
> - **适用**：要把已有的单线程系统部分线程化。
> - **不适用**：从零设计、一开始就按 shared-nothing 划分数据的系统（比如 Dragonfly）。

---

## 10. 检验

1. **回到第 0 节**。对照你的方案：命令由几个线程执行？如果你选了多线程加锁，`BLPOP` 的唤醒和 `MULTI/EXEC` 的原子性分别怎么保证？代价比 Redis 的方案大还是小？
2. **故障推演**。`appendfsync everysec`，磁盘突然变慢，单次 fsync 要 3 秒。客户端写入 `SET a 1` 并收到 OK，0.5 秒后服务器断电。按第 4.2 节的源码和表格，`a` 可能丢吗？如果断电换成 `kill -9`，结论会变吗？如果这是主节点、配置了一个副本，主节点断电后副本被提升，结论又会怎样？
   - 参考答案要点：断电时可能丢。后台 fsync 还在跑，`write(2)` 可能被推迟（`a` 还在用户态 `aof_buf`），即使已写入内核，也要等正在跑的 fsync 结束、再过一个检查点、新一次 fsync 完成才落盘，窗口是秒级且随磁盘变慢而变宽，不是固定的 2 秒。`kill -9`：若 `write(2)` 已完成，内核还在，不丢；若仍处在最多 2 秒的推迟期内，丢。主从切换：复制是异步的，副本可能还没收到 `a`，与 fsync 策略无关，可能丢。
3. **设计题**。你在做一个 Agent 运行时：每个会话有一份可变状态（消息历史、工具调用结果、记忆），工具调用可能耗时数秒。借鉴 Redis，哪些步骤必须串行？哪些可以外移？"会话"应该对应 Redis 的哪个概念：一个实例、一个 key，还是一个 client？

---

## 11. 延伸阅读

**作者文章（一手）**

- antirez，[Redis persistence demystified](http://oldblog.antirez.com/post/redis-persistence-demystified.html)（2012-03-26）：五步写路径、三种 fsync 策略、与 PostgreSQL 对比
- antirez，[Lazy Redis is better Redis](http://antirez.com/news/93)（2015）：lazyfree 的两种实现、对象去共享、对 I/O 线程的预言
- antirez，[An update about Redis developments in 2019](http://antirez.com/news/126)（2019-02-21）：拒绝"I/O threading"的完整理由，以及他想要的"slow operations threading"
- antirez，[Redis Virtual Memory: the story and the code](http://oldblog.antirez.com/post/redis-virtual-memory-story.html)（2010-02-03）：一个被放弃的线程化设计
- Redis 官方文档，[Diagnosing latency issues](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/)：fork 耗时实测表、透明大页、慢命令
- antirez，[Redis 6 RC1 is out today](http://antirez.com/news/131)、[Redis 6.0.0 GA is out!](http://antirez.com/news/132)

**源码与设计文档**

- [PR #13695 Async IO Threads](https://github.com/redis/redis/pull/13695)：第二代 I/O 线程的完整设计说明，包括取舍与暂停机制
- `src/iothread.c`、`src/networking.c`、`src/bio.c`、`src/lazyfree.c`、`src/aof.c`（均固定在 [`048c952b`](https://github.com/redis/redis/tree/048c952b2e2625af56ed152431a18556804a322d/src)）
- [Redis 事件库说明](https://redis.io/docs/latest/operate/oss_and_stack/reference/internals/internals-rediseventlib/)
- [Memcached threads.txt](https://github.com/memcached/memcached/blob/79e35287df4cd9e410c3a160c2552ea40a335e2c/doc/threads.txt)、[Dragonfly 架构文档](https://github.com/dragonflydb/dragonfly/blob/d16195bfb7939e931bcff4abefd8bb3c1bca325e/docs/df-share-nothing.md)（均固定到 commit，访问于 2026-12-31）

**论文**

- Ren, Faleiro, Abadi，[VLL: a lock manager redesign for main memory database systems](https://www.cs.umd.edu/~abadi/papers/vldbj-vll.pdf)：Dragonfly 多 key 原子操作的理论基础

**中文资料**

- 黄健宏，[《Redis 设计与实现》第一版（基于 Redis 2.6）在线版](https://redisbook.readthedocs.io/en/latest/)："事件"一章讲文件事件与时间事件，适合配合 `ae.c` 阅读；注意版本早于本文讨论的全部线程化改动
- 美团技术团队，[美团针对 Redis Rehash 机制的探索和实践](https://tech.meituan.com/2018/07/27/redis-rehash-practice-optimization.html)（2018）：从线上监控图出发定位 rehash 内存问题
