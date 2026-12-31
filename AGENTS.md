# Snowboarding fight town 双机开发约定

所有开发设备都以 GitHub 上的 `SakurajimaMaione/snowboarding-fight-town` 的 `main` 为共同基线。

1. 每次改游戏前，检查 `git remote -v` 和 `git status -sb`。保护未提交的工作和本地提交，确认当前分支。首次使用先克隆仓库。已有仓库在干净的 main 上运行 `git pull --ff-only origin main`，成功后阅读最新 AGENTS.md 和 README.md，再动手。使用功能分支时先同步 main，再把最新 main 合入工作分支。
2. 无法拉取就先解决同步问题。遇到分叉或冲突，保留两端改动，核对差异。无法确定如何兼容时询问用户。禁止强推、丢弃他人修改或用旧副本整体覆盖工作树。
3. 直接在同步后的仓库开发。每次改游戏都在同一次提交中更新相关源码、资源和 README.md，写清改动、验证结果、未测项和下一步。发版时核对版本号和脚本缓存参数。运行相关测试，检查暂存差异，只提交本次相关文件。
4. 推送前再次执行 `git fetch origin main`，用 `git merge-base --is-ancestor origin/main HEAD` 确认已包含远端最新提交。若另一台电脑已推送，合并其改动并重新测试、核对文档，再正常推送 main。若推送被拒，重新同步，不要强推。
5. 推送后核对 GitHub main 包含本次提交，检查工作区状态。游戏发版后验证 Pages 页面和脚本，报告提交号、测试和未解决事项。若未推送成功，明确告知用户本地与远端的差异。
