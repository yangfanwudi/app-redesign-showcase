import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, SPRING_HERO, StageProps } from "../styles";
import { PhoneMockup3D } from "../components/PhoneMockup3D";
import {
  ChapterEyebrow,
  FeaturePill,
  KineticHeadline,
} from "../components/StagePrimitives";

export const Scene4MsgDiscover: React.FC<StageProps> = ({ isPortrait }) => {
  const frame = useCurrentFrame(); // 0..180 (global 540..720)
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [168, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pLeft = spring({ fps, frame, config: SPRING_HERO });
  const pRight = spring({ fps, frame: Math.max(0, frame - 8), config: SPRING_HERO });

  const phoneW = isPortrait ? 395 : 350;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #F1F6FC 0%, #E7F0FA 55%, #DFEBFA 100%)",
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      {isPortrait ? (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "96px 44px 86px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <ChapterEyebrow
              index="03"
              label="消息去噪 & 发现搬家"
              frame={frame}
              accentColor={COLORS.brandBlue}
            />
            <KineticHeadline
              lines={["重要通知一眼置顶", "工具搬家、功能不丢"]}
              subline="「搬家，不瞎删」— 4 个闲聊群自动折叠，原 12 宫格统一 1.75px 线性图标移入发现页"
              frame={frame}
              align="center"
              fontSize={58}
              subSize={23}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
            }}
          >
            <PhoneMockup3D
              screenAsset="assets/03_msg_light.png"
              width={phoneW}
              translateY={interpolate(pLeft, [0, 1], [100, -16]) + Math.sin(frame * 0.04) * 4}
              rotateY={10}
            />
            <PhoneMockup3D
              screenAsset="assets/04_discover_light.png"
              width={phoneW}
              translateY={interpolate(pRight, [0, 1], [120, 24]) - Math.sin(frame * 0.04) * 4}
              rotateY={-10}
            />
          </div>

          <FeaturePill
            dotColor={COLORS.brandBlue}
            text="保留云盘/小组/大雅相似度全部能力，彻底消除首页视觉噪音"
            frame={frame}
            delay={14}
          />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 96px",
            gap: 64,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 28,
            }}
          >
            <PhoneMockup3D
              screenAsset="assets/03_msg_light.png"
              width={phoneW}
              translateY={interpolate(pLeft, [0, 1], [90, -18]) + Math.sin(frame * 0.04) * 4}
              rotateY={11}
            />
            <PhoneMockup3D
              screenAsset="assets/04_discover_light.png"
              width={phoneW}
              translateY={interpolate(pRight, [0, 1], [115, 22]) - Math.sin(frame * 0.04) * 4}
              rotateY={-9}
            />
          </div>

          <div
            style={{
              flex: 1,
              maxWidth: 640,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 24,
            }}
          >
            <ChapterEyebrow
              index="03"
              label="消息去噪 & 发现搬家"
              frame={frame}
              accentColor={COLORS.brandBlue}
            />
            <KineticHeadline
              lines={["重要通知置顶确认", "低频工具体面搬家"]}
              subline="体育课临时改至体育馆一楼室内，置顶「收到」确认不漏听；闲聊群默认折叠，全部工具统一 1.75px 线性图标收纳至发现页。"
              frame={frame}
              align="left"
              fontSize={62}
              subSize={25}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <FeaturePill
                dotColor={COLORS.brandBlue}
                text="信息分层：紧急置顶通知 / 课程作业群 / 折叠闲聊群"
                frame={frame}
                delay={14}
              />
              <FeaturePill
                dotColor={COLORS.successGreen}
                text="「搬家不瞎删」：保留云盘、大雅相似度等刚需功能"
                frame={frame}
                delay={22}
              />
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
