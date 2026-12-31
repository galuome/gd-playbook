# 游戏设计与开发手册 · Studio Playbook

**[在线阅读](https://wudixiaoshuaibi.github.io/studio-playbook/)　·　[下载可编辑的 HTML](https://wudixiaoshuaibi.github.io/studio-playbook/#download)　·　[提建议或聊聊你的实践](https://github.com/wudixiaoshuaibi/studio-playbook/issues/new)**

[![游戏设计与开发手册首页，点击在线阅读](assets/cover.jpg)](https://wudixiaoshuaibi.github.io/studio-playbook/)

我想做的小游戏，最好让人上手几秒就知道怎么玩，玩了很多次，还会突然想到一个新办法。

做游戏时，我经常要决定一个新点子值不值得做。比如玩家第一局输了，我会先看他第二局有没有换一种打法。如果他连自己为什么输都说不清楚，我更愿意先把这次失败的反馈做清楚，再考虑加新技能。

我把这些做取舍时会用到的判断整理成了这本手册。它写给独立开发者和小团队，尤其是和我一样，想把轻游戏、小游戏当成一件完整作品来打磨的人。**好玩、好看、好听、好故事**，是我希望每一款作品都能经得起推敲的四个方面。

## 从手头的问题开始读

全书目前有 **10 章、44 节**。你可以从第一章读起，也可以直接找一个正在遇到的问题。

| 正在考虑的事 | 推荐章节 |
| --- | --- |
| 团队对“好游戏”的理解一致吗？ | [01 工作室理念](https://wudixiaoshuaibi.github.io/studio-playbook/#c1) · [02 四项品质标准](https://wudixiaoshuaibi.github.io/studio-playbook/#c2) |
| 原型先验证什么？什么能让人愿意再来一次？ | [03 产品与立项](https://wudixiaoshuaibi.github.io/studio-playbook/#c3) · [04 玩法与内容设计](https://wudixiaoshuaibi.github.io/studio-playbook/#c4) |
| 角色的动机、玩家的选择和结果怎么接起来？ | [05 角色、系统与叙事](https://wudixiaoshuaibi.github.io/studio-playbook/#c5) · [06 交互与内容表达](https://wudixiaoshuaibi.github.io/studio-playbook/#c6) |
| 怎样让画面、声音和操作反馈彼此配合？ | [07 视听与制作](https://wudixiaoshuaibi.github.io/studio-playbook/#c7) · [08 开发与协作](https://wudixiaoshuaibi.github.io/studio-playbook/#c8) |
| 什么时候可以发布？上线后如何判断一次改动是否有效？ | [09 验证与发布](https://wudixiaoshuaibi.github.io/studio-playbook/#c9) · [10 运营与维护](https://wudixiaoshuaibi.github.io/studio-playbook/#c10) |

## 做一份自己的手册

欢迎大家参考、使用，也欢迎按自己的项目需要自由修改下载到本地的手册。

1. **在线阅读**　网页版只读。按 Ctrl / ⌘ + K 搜索，点击小节编号可以复制浏览器地址分享给伙伴。
2. **下载到本地**　点击页面右上角的「下载 HTML」。如果浏览器没有自动开始下载，也可以用这个按钮。图片、动效、正文和编辑器都在同一个文件里，离线可用。
3. **打开文件编辑**　用桌面版 Edge 或 Chrome 打开下载的 HTML。顶部「编辑」修改基本信息，章节页可以增删章节、调整顺序、编辑正文。
4. **保存并分享**　首次写入时按浏览器提示选中当前文件。若浏览器只能下载副本，请保留最新下载的文件。把保存好的 HTML 发给伙伴即可。本地修改不会上传到这个仓库。

## 欢迎交流

如果你试过其中一条建议，我很想听听它在真实项目里表现如何。哪一条帮你少走了弯路？哪一条在你的玩法里反而不成立？还有什么环节值得补充？

欢迎在 [Issues](https://github.com/wudixiaoshuaibi/studio-playbook/issues) 留言。写下章节编号、遇到的场景和你的想法就好。发现页面问题时，附上浏览器和复现步骤会很有帮助。请记得遮掉截图里的个人信息和未公开项目内容。

## 维护仓库

使用 Node.js 20 或更高版本，无需安装第三方依赖。

- `src/handbook.json` 保存手册内容，`src/page.html`、`src/style.css` 和 `src/app.js` 分别管理页面结构、样式与交互。
- `assets/portrait.webp` 是封面人物，`assets/cover.jpg` 是本页的预览图。
- 如果已经在本地 HTML 中改好了内容，可以运行 `npm run import -- "本地手册.html"` 替换内容源文件。先确认原有修改已备份，再用 `git diff` 核对导入结果。
- 运行 `npm run build` 生成根目录的 `index.html`，再运行 `npm test` 检查内容与构建结果是否一致。
- 将源文件和生成的 `index.html` 一起提交到 `main`。GitHub Pages 从该分支根目录提供只读预览。
