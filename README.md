# App ReDesign Showcase · 简约版学习通 Skill

把大众产品的 2~3 条核心痛点链路，做成**以假乱真、克制耐看、可直接交作业/发小红书**的完整交付包：Figma 规范 + 实机套壳图 + 横竖双版 Remotion 宣传片 + 发布文案。

- **Skill 工作流**：[SKILL.md](./SKILL.md)
- **标杆案例**：简约版学习通（课前签到、跨课 DDL、消息去噪）

![深浅色合集展示](https://cdn.jsdelivr.net/gh/yangfanwudi/app-redesign-showcase@06b9c99ccc83b552565660eab97dc2b7a4ee1a9a/assets/00_%E5%90%88%E9%9B%86%E5%B1%95%E7%A4%BA_%E6%B7%B1%E6%B5%85%E5%AF%B9%E6%AF%94_Showcase.png)
![核心 4 屏展示](https://cdn.jsdelivr.net/gh/yangfanwudi/app-redesign-showcase@06b9c99ccc83b552565660eab97dc2b7a4ee1a9a/assets/00_%E5%90%88%E9%9B%86%E5%B1%95%E7%A4%BA_%E6%A0%B8%E5%BF%834%E5%B1%8F_Light.png)

## 目录结构

```text
.
├── SKILL.md                    # 完整执行步骤与视觉验收清单
├── references/                 # 4 份设计规范与避坑文档
│   ├── 01_设计原则与配色变量.md
│   ├── 02_Figma实机套壳与2x导出流程.md
│   ├── 03_Remotion宣传片分镜与踩坑.md
│   └── 04_冬日氛围与小红书文案模板.md
├── scripts/
│   ├── extract_iphone_shell.py # 黑白双底 Difference Matting 抠透明手机壳
│   ├── embed_all_iphone17.py   # 批量合成吊壳图与四机展示海报
│   └── generate_audio.py       # 按 7 幕 Beat Map 合成配乐与点击音效
├── examples/remotion-template/ # 可复用 Remotion 源码骨架（9:16 + 16:9）
└── assets/                     # 标杆案例展示图、手机壳母版与氛围插画
```

## 使用方式

1. 作为 Agent Skill 使用：把本目录复制到 skills 目录并命名为 `app-redesign-showcase`（保留根 `SKILL.md`）。
2. 直接看参考：先读 `references/01` 与 `references/03`，再看 `assets/` 中的成稿效果图。
3. 运行 Remotion 模板：

   ```bash
   cd examples/remotion-template
   npm install
   npm run studio
   ```

4. Python 脚本需要 `Pillow`、`numpy` 等依赖，生图/音频相关 Key 一律通过环境变量传入，不写入仓库。

## 声明

- 代码与文档基于 MIT License 开源。
- 案例中出现的「学习通」及校园界面元素仅用于设计练习与学习参考，相关名称、商标与原始界面版权归各自权利人所有；请勿用于商业用途。
