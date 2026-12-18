# 02 Figma 实机套壳与 `@2x` 高清导出流程

## 一、核心原则：不要破坏原有原型画板

- **保留**所有 `393 × 852` 原始交互画板与连线不动（Figma Play 模式自带虚拟设备框，若直接给原画板套图片壳会出现“双层手机框”且破坏底部弹窗对齐）。
- **新增**可复用组件 `Mockup / iPhone 17 Shell Overlay`（`453 × 912`，即 `1359 × 2736` 母版的精确 `1/3`），并在画布独立展示行（如 Row 5）用**克隆副本**装入壳体（装入前清除克隆体的 `reactions` 避免干扰原型流）。

## 二、黑白双底 Difference Matting 提取无白边透明手机壳

Figma 的 `get_screenshot` 在节点直接渲染时会混入画布底色，导致透明屏幕区域与外边缘变成纯灰（如 `[75, 75, 75]`）。用**黑白双底分析法**可 100% 数学还原无损 RGBA 透明通道（保留抗锯齿侧键、钛金属高光、灵动岛蓝宝石镜头）：

1. 在 `use_figma` 中确认手机壳图片节点 `imageHash` 的原生尺寸（本案例为 `1359 × 2736`, `colorType: 6` RGBA）。
2. 创建两个临时画板（尺寸拉满到原图大小 `1359 × 2736`）：
   - `TEMP_BLK`：背景纯黑 `(0, 0, 0)` + 克隆手机壳
   - `TEMP_WHT`：背景纯白 `(1, 1, 1)` + 克隆手机壳
3. 调用 `get_screenshot(maxDimension: 2736, enableBase64Response: true)` 抓取两张 PNG（可避免代理/curl TLS 握手失败）。
4. 立即删除两个临时画板。
5. 运行 [extract_iphone_shell.py](../scripts/extract_iphone_shell.py) 执行公式还原：
   - `alpha = clamp(1 - mean(C_w - C_b) / 255, 0, 1)`
   - `F = C_b / alpha`（反预乘还原真实前景色）

### 本案例实测对齐参数（`iPhone 17` 母版）
- 母版尺寸：`1359 × 2736`（`@3x`）
- 透明屏幕开孔：`x = 90..1268`（宽 `1179 = 393 × 3`），`y = 90..2645`（高 `2556 = 852 × 3`）
- 精确比例（CSS 百分比，供 Remotion 使用）：
  - `left: 6.58%`、`top: 3.25%`、`width: 86.84%`、`height: 93.50%`
  - 屏幕裁切圆角：`radius=156`（@3x 下，外扩 `pad=4px` 藏入黑边玻璃下方防止露白角）
- Figma 中对应尺寸：`453 × 912` 外框，`Screen Aperture (393×852)` 位于 `(30, 30)`，圆角 `52`。

## 三、Figma `@2x` 高清界面导出技巧

`get_screenshot` 的 `maxDimension` 只会**封顶缩小**，不会把 `393 × 852` 自动放大。要做高清视频或大尺寸展示海报，应：

1. 在 `use_figma` 远离主画布的坐标（如 `y = -4500`）克隆目标画板，调用 `clone.rescale(2)` 得到 `786 × 1704` 的矢量清晰缩放版。
2. 对临时克隆调用 `get_screenshot(maxDimension: 1704, enableBase64Response: true)`，直接落盘读取（避开 curl 403/TLS 异常）。
3. 导出完毕立即删除所有 `TEMP_2X_*` 节点。

## 四、批量本地套壳与展示海报

使用 [embed_all_iphone17.py](../scripts/embed_all_iphone17.py)：
- 支持通过命令行参数指定 `--assets`、`--shell`、`--out`。
- 自动输出透明背景单机套壳图（`1359 × 2736`），适合直接拖进 PPT、Keynote、Figma 或作业压缩包。
- 自动生成横向 4 机柔和投影展示海报（`2512 × 1327`），适合做小红书首图或视频封面。
