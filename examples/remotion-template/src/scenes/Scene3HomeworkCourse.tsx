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

export const Scene3HomeworkCourse: React.FC<StageProps> = ({ isPortrait }) => {
  const frame = useCurrentFrame(); // 0..180 (global 360..540)
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [168, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pMain = spring({ fps, frame, config: SPRING_HERO });
  const pSide = spring({ fps, frame: Math.max(0, frame - 8), config: SPRING_HERO });

  // Beat map: global 15.40s = 462f -> relative 102f tap on "确认提交作业"
  // Main phone: 0..64 shows 02_homework_light, 64..104 crossfades to 06_submit_light, 106..180 fades to 11_submit_done_light
  const toSubmit = interpolate(frame, [62, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toDone = interpolate(frame, [104, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mainBase =
    frame < 104 ? "assets/02_homework_light.png" : "assets/06_submit_light.png";
  const mainNext =
    frame < 104 ? "assets/06_submit_light.png" : "assets/11_submit_done_light.png";
  const mainCross = frame < 104 ? toSubmit : toDone;

  const phoneW = isPortrait ? 395 : 350;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(145deg, #F6F8FC 0%, #EBF1FA 52%, #E2E9F7 100%)",
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Subtle decorative radial accent */}
      <div
        style={{
          position: "absolute",
          right: "-10%",
          top: "12%",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(239,68,68,0.08) 0%, rgba(29,99,255,0.06) 50%, transparent 72%)",
        }}
      />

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
              index="02"
              label="作业 DDL 聚合 & 二级去噪"
              frame={frame}
              accentColor={COLORS.urgentRed}
            />
            <KineticHeadline
              lines={["跨课作业防遗漏", "过期签到收进折叠条"]}
              subline="严格克制红色提示：仅「今晚截止」标红 · 课程页移除干扰客服悬浮"
              frame={frame}
              align="center"
              fontSize={58}
              subSize={24}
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
              screenAsset={mainBase}
              nextScreenAsset={mainNext}
              crossfade={mainCross}
              width={phoneW}
              translateY={interpolate(pMain, [0, 1], [90, -14]) + Math.sin(frame * 0.04) * 4}
              rotateY={8}
              tapCue={{ frame, tapFrame: 102, xPct: 50, yPct: 93.8 }}
            />
            <PhoneMockup3D
              screenAsset="assets/05_course_light.png"
              width={phoneW}
              translateY={interpolate(pSide, [0, 1], [120, 26]) - Math.sin(frame * 0.04) * 4}
              rotateY={-10}
              scale={0.94}
            />
          </div>

          <FeaturePill
            dotColor={COLORS.urgentRed}
            text="按时间紧急度排序：今晚 22:00 / 23:59 → 本周待交"
            frame={frame}
            delay={16}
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
              flex: 1,
              maxWidth: 640,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 26,
            }}
          >
            <ChapterEyebrow
              index="02"
              label="作业 DDL 聚合 & 详情去噪"
              frame={frame}
              accentColor={COLORS.urgentRed}
            />
            <KineticHeadline
              lines={["跨课 DDL 一览", "过期签到优雅收口"]}
              subline="再也不用逐个点进课程查作业，二级课程页同步移除卡通悬浮广告，折叠 12 条已过期签到。"
              frame={frame}
              align="left"
              fontSize={64}
              subSize={26}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <FeaturePill
                dotColor={COLORS.urgentRed}
                text="今晚截止严格标红 · 支持单页拍照/PDF直接提交"
                frame={frame}
                delay={14}
              />
              <FeaturePill
                dotColor={COLORS.brandBlue}
                text="历史签到默认折叠（12 条），保留可回溯入口"
                frame={frame}
                delay={22}
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 28,
            }}
          >
            <PhoneMockup3D
              screenAsset={mainBase}
              nextScreenAsset={mainNext}
              crossfade={mainCross}
              width={phoneW}
              translateY={interpolate(pMain, [0, 1], [80, -18]) + Math.sin(frame * 0.04) * 5}
              rotateY={10}
              tapCue={{ frame, tapFrame: 102, xPct: 50, yPct: 93.8 }}
            />
            <PhoneMockup3D
              screenAsset="assets/05_course_light.png"
              width={phoneW}
              translateY={interpolate(pSide, [0, 1], [110, 22]) - Math.sin(frame * 0.04) * 5}
              rotateY={-10}
              scale={0.94}
            />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
