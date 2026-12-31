# 游戏设计与开发手册 · Studio Playbook

**[在线阅读](https://galuome.github.io/studio-playbook/)　·　[下载可编辑的 HTML](https://galuome.github.io/studio-playbook/#download)　·　[提建议或聊聊你的实践](https://github.com/galuome/studio-playbook/issues/new)**

[![游戏设计与开发手册首页，点击在线阅读](assets/cover.jpg)](https://galuome.github.io/studio-playbook/)

我希望玩家第一次玩我的小游戏就能轻松上手，哪怕已经通关好几次，再玩时也能有新的发现。

比如，游戏里有一条河。有人去上游找浅滩，有人踩着倒下的树过河，还有人把原本用来冻住敌人的冰箭射进水里，给自己冻出一条路。

我喜欢这种自由。设计关卡时，我会先想清楚玩家要解决什么问题，再给他们留出自己找答案的空间。只要符合游戏规则，哪怕是我事先没想到的解法，也应该算过关。

过了河，为什么还想回来？有人想试试冰箭还能用在哪儿，有人惦记着上游没走过的岔路，有人想看看雨停后的山谷。还有人已经摸熟了整张地图，打算再来一局，拿下“全程无伤”的成就。

我把这些设计上的取舍写进了这本手册，分享给独立开发者和小团队。小游戏也值得当作艺术品来打磨。从立项到发布，我始终看重四件事——**好玩、好看、好听、好故事**。

## 从手头的问题开始读

全书有 **10 章、44 节**。你可以从第一章读起，也可以先挑一个正在遇到的问题。

| 正在考虑的事 | 推荐章节 |
| --- | --- |
| 团队对“好游戏”的理解一致吗？ | [01 工作室理念](https://galuome.github.io/studio-playbook/#c1) · [02 四项品质标准](https://galuome.github.io/studio-playbook/#c2) |
| 怎样让同一道难题有多种解法，让玩家通关后还想再试？ | [03 产品与立项](https://galuome.github.io/studio-playbook/#c3) · [04 玩法与内容设计](https://galuome.github.io/studio-playbook/#c4) |
| 怎样让玩家看出，自己的选择改变了角色的命运？ | [05 角色、系统与叙事](https://galuome.github.io/studio-playbook/#c5) · [06 交互与内容表达](https://galuome.github.io/studio-playbook/#c6) |
| 怎样让画面、声音和操作反馈彼此配合？ | [07 视听与制作](https://galuome.github.io/studio-playbook/#c7) · [08 开发与协作](https://galuome.github.io/studio-playbook/#c8) |
| 什么时候可以发布？上线后如何判断一次改动是否有效？ | [09 验证与发布](https://galuome.github.io/studio-playbook/#c9) · [10 运营与维护](https://galuome.github.io/studio-playbook/#c10) |

## 做一份自己的手册

欢迎参考这本手册。下载后，你可以自由修改，留下适合自己团队的做法，补上项目里的经验。

1. **在线阅读**　网页版只读。按 Ctrl / ⌘ + K 搜索，点击小节编号后，复制地址栏中的链接，就能把这一节分享给伙伴。
2. **下载到本地**　点击页面右上角的「下载 HTML」。如果浏览器没有自动开始下载，也可以用这个按钮。图片、动效、正文和编辑器都在同一个文件里，离线可用。
3. **打开文件编辑**　用桌面版 Edge 或 Chrome 打开下载的 HTML。顶部「编辑」修改基本信息，章节页可以增删章节、调整顺序、编辑正文。
4. **保存并分享**　首次写入时按浏览器提示选中当前文件。若浏览器只能下载副本，请保留最新下载的文件。把保存好的 HTML 发给伙伴即可。本地修改不会上传到这个仓库。

## 欢迎交流

你做的游戏里，玩家有没有找到过你意料之外的解法？哪一处细节让他们通关后还想回来？我很想听听这些故事。手册里有讲不清楚的地方，或有些建议在你的项目里行不通，也欢迎直接指出来。

欢迎在 [Issues](https://github.com/galuome/studio-playbook/issues) 留言。写下章节编号、遇到的场景和你的想法就好。发现页面问题时，附上浏览器和复现步骤会很有帮助。请记得遮掉截图里的个人信息和未公开项目内容。

## 维护仓库

使用 Node.js 20 或更高版本，无需安装第三方依赖。

- `src/handbook.json` 保存手册内容，`src/page.html`、`src/style.css` 和 `src/app.js` 分别管理页面结构、样式与交互。
- `assets/portrait.webp` 是封面人物，`assets/cover.jpg` 是本页的预览图。
- 如果已经在本地 HTML 中改好了内容，可以运行 `npm run import -- "本地手册.html"` 替换内容源文件。先确认原有修改已备份，再用 `git diff` 核对导入结果。
- 运行 `npm run build` 生成根目录的 `index.html`，再运行 `npm test` 检查内容与构建结果是否一致。
- 将源文件和生成的 `index.html` 一起提交到 `main`。GitHub Pages 从该分支根目录提供只读预览。
