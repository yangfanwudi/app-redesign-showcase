import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_SANS, SPRING_HERO, StageProps } from "../styles";
import { PhoneMockup3D } from "../components/PhoneMockup3D";

const GALLERY_SCREENS = [
  "assets/01_home_light.png",
  "assets/02_homework_light.png",
  "assets/03_msg_light.png",
  "assets/04_discover_light.png",
  "assets/01_home_dark.png",
  "assets/05_course_dark.png",
  "assets/03_msg_dark.png",
  "assets/12_import_light.png",
  "assets/08_checkin_success.png",
  "assets/13_profile_dark.png",
];

export const Scene7Finale: React.FC<StageProps> = ({ isPortrait }) => {
  const frame = useCurrentFrame(); // 0..120 (global 1080..1200)
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const cardSpring = spring({
    fps,
    frame: Math.max(0, frame - 8),
    config: SPRING_HERO,
  });

  const panX = interpolate(frame, [0, 120], [100, -180]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, #17233B 0%, ${COLORS.darkBgTop} 68%, #04060A 100%)`,
        overflow: "hidden",
        opacity: fadeIn,
        fontFamily: FONT_SANS,
      }}
    >
      {/* 3D Keynote Perspective Wall of iPhone 17 Hardware Mockups */}
      <div
        style={{
          position: "absolute",
          inset: "-16%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
          opacity: 0.34,
          transform: `perspective(1400px) rotateX(22deg) rotateZ(-8deg) translate3d(${panX}px, -20px, 0px)`,
        }}
      >
        {[0, 1].map((rowIdx) => (
          <div
            key={rowIdx}
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 36,
              transform: `translateX(${rowIdx === 1 ? -140 : 40}px)`,
            }}
          >
            {GALLERY_SCREENS.slice(rowIdx * 5, rowIdx * 5 + 5).map((src, i) => (
              <PhoneMockup3D
                key={`${rowIdx}-${i}`}
                screenAsset={src}
                width={isPortrait ? 250 : 280}
                shadowVariant="dark"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Central Frosted Keynote Hero Summary Card */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: isPortrait ? "0 52px" : "0 160px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: isPortrait ? "56px 40px" : "60px 88px",
            borderRadius: 36,
            backgroundColor: "rgba(11, 15, 25, 0.82)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            boxShadow:
              "0 36px 96px rgba(0, 0, 0, 0.65), 0 0 80px rgba(29, 99, 255, 0.22)",
            backdropFilter: "blur(20px)",
            transform: `scale(${interpolate(cardSpring, [0, 1], [0.9, 1])}) translateY(${interpolate(
              cardSpring,
              [0, 1],
              [36, 0]
            )}px)`,
            opacity: cardSpring,
          }}
        >
          <div
            style={{
              fontSize: isPortrait ? 22 : 24,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#60A5FA",
              marginBottom: 16,
            }}
          >
            THREE-DAY REDESIGN SHOWCASE
          </div>

          <div
            style={{
              fontSize: isPortrait ? 72 : 92,
              fontWeight: 900,
              lineHeight: 1.12,
              background: "linear-gradient(135deg, #FFFFFF 0%, #93C5FD 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: 24,
            }}
          >
            学习通 · ReDesign
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: isPortrait ? "column" : "row",
              gap: isPortrait ? 14 : 24,
              marginBottom: 30,
            }}
          >
            {[
              "28 屏高保真画板",
              "120 条交互闭环",
              "浅深双冬日氛围",
            ].map((stat) => (
              <div
                key={stat}
                style={{
                  padding: "12px 26px",
                  borderRadius: 999,
                  backgroundColor: "rgba(37, 99, 235, 0.20)",
                  border: "1px solid rgba(96, 165, 250, 0.35)",
                  fontSize: isPortrait ? 24 : 26,
                  fontWeight: 700,
                  color: "#E2E8F0",
                }}
              >
                {stat}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: isPortrait ? 26 : 30,
              fontWeight: 600,
              color: "#CBD5E1",
              lineHeight: 1.5,
            }}
          >
            湖南工业大学 · 「搬家，不瞎删」的早八克制重塑
          </div>

          <div
            style={{
              marginTop: 18,
              fontSize: isPortrait ? 20 : 22,
              fontWeight: 500,
              color: "#64748B",
            }}
          >
            Figma Variables · Prototype · 真机交互原型 + iPhone 17 实机质感
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
