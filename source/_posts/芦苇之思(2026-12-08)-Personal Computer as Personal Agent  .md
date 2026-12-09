---
title: 芦苇之思(2026-12-08)-Personal Computer as Personal Agent
tags:
  - daoyuzhai
description: "Personal Computer as Personal Agent"
abbrlink: 39217
date: 2026-12-08 18:52:00
---

Personal Agent 我觉得眼下还是一种产品态：装在电脑里的一个应用。窗口在，权限向这个应用申请，记忆写在它自己的仓库里。很长一段时间后的应用态会是：**Personal Computer as Personal Agent**。PC 本身变成那个 agent。窗口可以不在，权限向这台机器申请，记忆写进这个人在这台机器上的地址空间。Workbuddy 到那时是住进来的一种能力，电脑才是那个 agent。

分开这几条演变的，是谁拥有调度原语，谁是委托人。沿着这根轴，有三种演进。它们可以叠在一起，也可以有一条单独走到终局。

一，Manus，Claude Code，OpenClaw，Workbuddy，豆包等类似的 Agent 会逐步下沉，接管操作系统的整个应用层，将个人 PC 变成它们统一调度的资源。会话、工具循环和用户关系在它们手里，委托人仍是使用这台机器的人，操作系统及硬件设计开始跟随某一个巨无霸 Agent 的标准；

二，macOS，Microsoft Windows，Linux 等现有操作系统厂商开始 Agent-Native 的新一代 OS 设计，从进程管理，内存管理，网络协议，CPU-GPU 协同上设计新一代 ACI（Agent-Computer Interface，给 Agent 用的系统接口），孕育新一代的 Agent 应用。调度原语在操作系统手里。电脑变成 Agent 之后，委托人容易从「这个人」滑成「这个账号在这套系统里的租户」；

三，Anthropic，OpenAI，月之暗面这类模型厂商联合英伟达，Intel，华为这样的硬件厂商，从系统 Harness 切入，以模型为基础构建 Model-OS-Agent 的产品体系。操作系统原生支持的是模型资源：权重、推理调度和加速器。个人关系变成模型运行时上面的一层策略。

三条可以叠着发生：模型厂商提供运行时，操作系统露出 ACI，上面再坐一个个人 Agent。别处还会有别的演变途径。圆心是同一件事：个人计算机变成替这个人持有授权的那一个 Agent。
