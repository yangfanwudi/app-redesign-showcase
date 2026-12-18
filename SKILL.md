---
name: app-redesign-showcase
description: >-
  Use this skill when redesigning a popular mobile app (UI/UX ReDesign) and packaging the
  deliverable end-to-end: audit pain points, build Light/Dark Figma Variables and components,
  keep high-density restraint ("move, don't blindly delete"), extract a lossless alpha-matted
  phone hardware bezel, batch-export 2x retina mockups & poster boards, and render 9:16 + 16:9
  Remotion promo videos with procedural audio. Includes the verified "简约版学习通 (HUT)" benchmark case.
---

# App ReDesign Showcase 工作流（标杆案例：简约版学习通）

将大众产品的 2~3 条核心痛点链路做成**“以假乱真、克制耐看、可直接交作业/发小红书”**的完整交付包（Figma 规范 + 实机套壳图 + 横竖双版宣传片 + 发布文案）。

## 核心参考资料（按需阅读）

- 设计原则、红点纪律与浅/深色变量表：[01_设计原则与配色变量.md](./references/01_设计原则与配色变量.md)
- 黑白双底抠透明手机壳、对齐公式与 Figma 2x 导出：[02_Figma实机套壳与2x导出流程.md](./references/02_Figma实机套壳与2x导出流程.md)
- 7 幕 40 秒 Remotion 宣传片分镜、音频节拍与防坑指南：[03_Remotion宣传片分镜与踩坑.md](./references/03_Remotion宣传片分镜与踩坑.md)
- 氛围插画避坑指南与小红书 3 套文案模板：[04_冬日氛围与小红书文案模板.md](./references/04_冬日氛围与小红书文案模板.md)
- 可复用 Remotion 源码骨架：[examples/remotion-template/](./examples/remotion-template/)

## 标准执行步骤

### Step 1：痛点审计与克制改版设计
1. 锁定产品**最常被吐槽的 2~3 条高频主链路**（标杆案例：课前签到、跨课 DDL、消息去噪）。
2. 先确立**「搬家，不瞎删」**原则：高频动作置顶到首页 1 步直达；低频工具统一线性图标线宽后搬进“发现/工具”页，功能一个不丢。
3. 建立 Figma `Theme` Local Variables（`Light` / `Dark` 双列），全图层绑变量而非写死色值，严格执行**红点克制纪律**（见 [01_设计原则与配色变量.md](./references/01_设计原则与配色变量.md)）。
4. 贴合目标用户真实场景（标杆案例为湖南工业大学真实教学楼、课程及智慧工大/超级工大课表导入）。

### Step 2：真机硬件套壳提取与批量合成
1. 若用户在 Figma 中放入了透明屏手机壳 PNG，用**黑白双底 Difference Matting** 提取无白边、保留灵动岛镜头光学与侧键阴影的 lossless RGBA 壳体母版，运行 [extract_iphone_shell.py](./scripts/extract_iphone_shell.py)。
2. 保留原有 `393×852` 原型画板与交互连线不动，在 Figma 中新建 `Mockup / Shell Overlay` 组件及独立的展示行（Row 5），避免在 Figma Play 模式出现双层手机框。
3. 用临时 `rescale(2)` 克隆 + `get_screenshot(maxDimension: 1704)` 获取 `@2x` (`786×1704`) 高清界面截图（用后立即删除临时克隆），详细步骤见 [02_Figma实机套壳与2x导出流程.md](./references/02_Figma实机套壳与2x导出流程.md)。
4. 运行 [embed_all_iphone17.py](./scripts/embed_all_iphone17.py) 一键合成透明背景单机套壳 PNG 与横向 4 机展示海报。

### Step 3：40 秒 Apple 风格宣传片（9:16 + 16:9）
1. 复用 [examples/remotion-template/](./examples/remotion-template/)，将真实原版痛点图、`@2x` 改版图、透明壳体母版与氛围插画放入 `public/assets/`。
2. 运行 [generate_audio.py](./scripts/generate_audio.py) 按 7 幕 Beat Map 合成配乐与 UI 点击音效 WAV。
3. 分别渲染 `XuexitongPromoVertical` (`1080×1920`) 与 `XuexitongPromoLandscape` (`1920×1080`)，注意避开跨分屏文字低对比度、`browser.close()` 挂起等已知坑点（见 [03_Remotion宣传片分镜与踩坑.md](./references/03_Remotion宣传片分镜与踩坑.md)）。

### Step 4：视觉验收（强制检查清单）
- **套壳图**：检查手机外轮廓无白边/灰边，灵动岛镜头与 UI 状态栏对齐，合成海报无截断。
- **宣传片关键帧**：渲染全片前先出代表帧检查中文字体、按钮点击波纹位置、横竖屏留白与文字对比度；成片后用 Remotion 自带 `ffprobe.exe` 核验时长、帧率、分辨率与 AAC 双声道音轨，再抽帧目检。
- **清理**：删除 Figma 临时 `TEMP_2X_*` 克隆节点，结束遗留后台渲染任务。
