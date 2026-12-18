import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_SANS, SPRING_HERO, StageProps } from "../styles";
import { PhoneMockup3D } from "../components/PhoneMockup3D";
import {
  AmbientParticles,
  ChapterEyebrow,
  FeaturePill,
} from "../components/StagePrimitives";

export const Scene6DayNight: React.FC<StageProps> = ({ isPortrait }) => {
  const frame = useCurrentFrame(); // 0..180 (global 900..1080)
  const { fps, width, height } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [168, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic curtain wipe exposing Night Dark Mode starting frame 24 -> 72
  const nightReveal = spring({
    fps,
    frame: Math.max(0, frame - 22),
    config: { damping: 20, stiffness: 75, mass: 1 },
  });

  const splitPct = interpolate(nightReveal, [0, 1], [100, 50]);

  const phoneSpringL = spring({ fps, frame, config: SPRING_HERO });
  const phoneSpringR = spring({
    fps,
    frame: Math.max(0, frame - 26),
    config: SPRING_HERO,
  });

  // At frame 90, show optional theme switch bottom sheet subtle swap on dark side or keep clean Hero Light vs Dark!
  const darkCross = interpolate(frame, [105, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneW = isPortrait ? 395 : 338;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
        fontFamily: FONT_SANS,
      }}
    >
      {/* Base Dark Night Side (Full layer underneath) */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(155deg, #0D111A 0%, #151822 55%, #1E1412 100%)",
        }}
      >
        <Img
          src={staticFile("assets/winter_min_night.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.24,
          }}
        />
        <AmbientParticles
          frame={frame}
          mode="ember"
          width={width}
          height={height}
          count={24}
        />
      </AbsoluteFill>

      {/* Light Day Overlay clipped cleanly to splitPct% from left */}
      <AbsoluteFill
        style={{
          clipPath: isPortrait
            ? `inset(0 ${100 - splitPct}% 0 0)`
            : `inset(0 ${100 - splitPct}% 0 0)`,
          background:
            "linear-gradient(155deg, #EFF5FF 0%, #DCE8FD 55%, #CFE0FC 100%)",
        }}
      >
        <Img
          src={staticFile("assets/winter_min_day.png")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.22,
          }}
        />
        <AmbientParticles
          frame={frame}
          mode="snow"
          width={width}
          height={height}
          count={24}
        />
      </AbsoluteFill>

      {/* Glowing Divider Line */}
      <div
        style={{
          position: "absolute",
          left: `${splitPct}%`,
          top: 0,
          bottom: 0,
          width: 3,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(251,146,60,0.85) 35%, rgba(96,165,250,0.85) 70%, rgba(255,255,255,0) 100%)",
          boxShadow: "0 0 24px rgba(251, 146, 60, 0.5)",
          zIndex: 4,
        }}
      />

      {/* Stage Content */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isPortrait ? "92px 36px 84px" : "42px 90px 44px",
          zIndex: 6,
        }}
      >
        {/* Top Dual Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <ChapterEyebrow
            index="05"
            label="浅深双冬日氛围 · Figma Variables 一键切换"
            frame={frame}
            solidDark
            accentColor={COLORS.warmAmber}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 20,
              fontSize: isPortrait ? 44 : 54,
              fontWeight: 900,
            }}
          >
            <span
              style={{
                color: "#0F172A",
                backgroundColor: "rgba(255,255,255,0.78)",
                padding: "4px 20px",
                borderRadius: 16,
              }}
            >
              昼 · 雪地嬉戏
            </span>
            <span style={{ color: "#94A3B8", fontSize: 34 }}>↔</span>
            <span
              style={{
                color: "#FDE68A",
                backgroundColor: "rgba(15, 23, 42, 0.78)",
                border: "1px solid rgba(251, 146, 60, 0.35)",
                padding: "4px 20px",
                borderRadius: 16,
                opacity: nightReveal,
              }}
            >
              夜 · 炉火安眠
            </span>
          </div>
        </div>

        {/* Twin iPhone 17 Contrast Showcase */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: isPortrait ? 28 : 110,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <PhoneMockup3D
              screenAsset="assets/01_home_light.png"
              width={phoneW}
              translateY={interpolate(phoneSpringL, [0, 1], [80, 0]) + Math.sin(frame * 0.04) * 4}
              rotateY={8}
              shadowVariant="light"
            />
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.88)",
                color: "#1E293B",
                fontSize: 20,
                fontWeight: 700,
                boxShadow: "0 8px 20px rgba(15,23,42,0.10)",
              }}
            >
              Light · 清透雪境（早八醒神）
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              opacity: nightReveal,
            }}
          >
            <PhoneMockup3D
              screenAsset="assets/01_home_dark.png"
              nextScreenAsset="assets/05_course_dark.png"
              crossfade={darkCross}
              width={phoneW}
              translateY={interpolate(phoneSpringR, [0, 1], [80, 0]) - Math.sin(frame * 0.04) * 4}
              rotateY={-8}
              shadowVariant="dark"
            />
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(24, 28, 36, 0.90)",
                border: "1px solid rgba(251, 146, 60, 0.35)",
                color: "#FDE68A",
                fontSize: 20,
                fontWeight: 700,
                boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
              }}
            >
              Dark · #0E1116 护眼不刺眼
            </div>
          </div>
        </div>

        <FeaturePill
          dotColor={COLORS.warmAmber}
          text="简约无描边矢量风格 · 收起 24% 低对比度不刺眼卡片"
          frame={frame}
          delay={34}
          dark
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
