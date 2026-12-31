# 参与修订

这份规范关注能够跨项目使用的设计原则、判断依据和工作方法。欢迎在 [Issues 提出修订建议](https://github.com/galuome/galuome-design-playbook/issues/new?template=practice.md)，也可以直接提交文本修订。

## 判断一项建议是否适合进入正文

1. **明确意图。** 说明要改善的玩家体验和要支持的设计决策。
2. **界定范围。** 写清成立的条件、可能的冲突和需要保留的创作自由。只与单个项目有关的细节由项目自行维护。
3. **给出依据。** 区分价值主张、观察结论与尚待检验的假设。说明如何评估设计是否达到了预期。
4. **保持一致。** 检查与已有原则的关系，合并重叠内容，明确修订对其他章节的影响。

## 表达与维护

正文使用简洁、准确的语言，直接阐明原则、适用条件和方法。保留不同创作方向的合理空间。涉及重大判断的修改，在 [修订记录](CHANGELOG.md) 中说明缘由和影响。

讨论时请标明手册版本及章节。请勿公开个人资料、未发布的项目内容或未经授权的材料。

## 维护内容与网页

使用 Node.js 20 或更高版本，无需安装第三方依赖。

- 正文、章节顺序、品牌和版本号在 `src/handbook.json`。序言和使用说明分别在 `src/foreword.md`、`src/afterword.md`。
- 也可以先下载 HTML，在本地编辑并保存，再运行 `npm run import -- "本地手册.html"`。导入会替换当前内容源文件，请先保留备份并用 `git diff` 核对差异。
- `src/page.html`、`src/style.css` 和 `src/app.js` 管理页面结构、样式与交互。`scripts/readme.mjs` 负责文字版的排版。
- 运行 `npm run build` 同时生成 `README.md` 和 `index.html`。直接编辑生成文件会在下次构建时丢失。
- 运行 `npm test` 检查内容、目录、链接和生成结果。在 GitHub 预览 Markdown，检查网页阅读、下载和本地编辑。封面有变化时更新 `assets/cover.jpg`。
- 将源稿、生成结果和对应的修订记录一起提交。合入 `main` 后，GitHub 首页显示完整手册，GitHub Pages 从根目录更新网页。

[返回手册目录](README.md#contents)
