---
title: "Google Jules 12 月 31 日停服，如何导出会话、代码补丁和定时任务？"
date: 2026-12-28 09:50:00
tags:
  - Google Jules
  - GitHub
  - AI 编程
categories:
  - AI 工具
description: "Google Jules 将于 2026 年 12 月 31 日停服。按官方流程导出数据后，用三项检查确认重要会话、补丁和仓库配置是否齐全。"
---

如果你用 Jules 修过一个 bug，最后没提 PR，现在还能找回当时的改动吗？

先去 GitHub 看分支。已经推上去的代码、分支和 PR 都会保留。如果改动只留在 Jules 会话里，趁现在把补丁导出来。按 [Google 的停服公告](https://jules.google/docs/changelog#jules-turndown)，Jules 在 11 月 11 日后进入只读状态，2026 年 12 月 31 日结束服务。公告没给具体截止时刻，建议今天就备份。

## 如何导出

在装有 npm 和 Python 3 的电脑上，打开终端，回到用户主目录，安装 Jules Tools 并登录原账号。

```bash
cd ~
npm install -g @google/jules
jules login
```

接着在主目录启动你信任的命令行编程助手，例如 Antigravity CLI。打开上面的公告，找到 **Jules Turndown → Export prompt**，检查后把整段提示词连同 Python 脚本一起交给助手。脚本会读取本机登录凭据，请保留官方提示词中禁止输出令牌和环境变量值的要求。

## 看到导出成功，还要查哪三处？

1. **先看终端里的 `error_count`。** 官方脚本遇到单个会话下载失败时会跳过它，最后仍会打印导出路径。`sessions` 统计的是列表长度。若有错误，先看 `errors` 里列出的前十条。所有请求都报 401 时，重新运行 `jules login` 后再试。
2. **找回那次没提 PR 的改动。** 打开 `~/jules-export/sessions/`，在各会话的 `summary.md` 中搜索当时的报错，核对同目录的补丁。如果只有讨论记录，去 `activities.json` 查看最后一步究竟执行到了哪里。
3. **核对每天自动跑的任务。** 打开 `scheduled-tasks.json`，挑一个还要继续用的任务，到 `repos/` 下找对应的 `setup.sh` 和 `test-command.txt`。这两项从历史会话恢复，可能缺失。对照仓库当前的 CI 配置补齐，再到新工具里重建定时任务。

最后，把导出目录加密备份。`env-variables.json` 可能包含敏感值，补丁和日志也可能暴露私有代码。不要把整个目录提交到 Git，求助时只贴脱敏后的错误信息。
