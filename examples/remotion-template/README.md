# Remotion 宣传片精简源码骨架

本目录仅保留可复用的 Remotion 源码与配置（不含 `node_modules/`、`public/assets/` 媒体文件与渲染产物），避免 Skill 包臃肿。

## 复用步骤

1. 在工作目录复制本文件夹内容。
2. 将素材放入 `public/assets/`：
   - 透明硬件手机壳母版：`iphone17_bezel_3x.png`（参考 `../../assets/`）
   - 各界面 `@2x` PNG 截图（如 `01_home_light.png`、`01_home_dark.png` 等）
   - 氛围插画背景：`winter_min_day.png`、`winter_min_night.png`
   - 节拍同步配乐：`bgm.wav`（可由 `../../scripts/generate_audio.py --out public/assets/bgm.wav` 生成）
3. Windows 下使用 `pnpm install`（若环境有沙箱，安装依赖需允许联网），并在 `remotion.config.ts` / `render_*.mjs` 中确认本机 `browserExecutable` Chrome 路径。
4. 先跑 `node render_stills.mjs` 目检关键帧（检查字体、点击波纹、对比度与留白），再跑 `node render_videos.mjs` 导出 9:16 与 16:9 成片。
5. 修改 `render_videos.mjs` 中的 `OUT_VERTICAL` / `OUT_LANDSCAPE` 输出路径后再执行。
