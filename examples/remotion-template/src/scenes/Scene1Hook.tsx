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
import { COLORS, FONT_SANS, SPRING_HERO, SPRING_SNAPPY, StageProps } from "../styles";
import { ChapterEyebrow } from "../components/StagePrimitives";

const PAIN_CARDS = [
  {
    src: "assets/old_splash.jpg",
    badge: "开屏广告打断",
    note: "早八进门先看 5 秒广告",
    tilt: -8,
  },
  {
    src: "assets/old_home.jpg",
    badge: "12 宫格寻路",
    note: "签到藏在层层菜单深处",
    tilt: 0,
  },
  {
    src: "assets/old_msg.jpg",
    badge: "通知与闲聊混杂",
    note: "重要调课通知极易淹没",
    tilt: 8,
  },
];

export const Scene1Hook: React.FC<StageProps> = ({ isPortrait }) => {
  const frame = useCurrentFrame(); // 0..150
  const { fps, width, height } = useVideoConfig();

  // Phase A: 0..76 -> Pain showcase. Phase B: 72..150 -> "4~5步 -> 1步" Hero impact
  const phaseBProgress = spring({
    fps,
    frame: Math.max(0, frame - 74),
    config: SPRING_HERO,
  });

  const scanY = interpolate(frame, [66, 94], [-0.15 * height, 1.15 * height], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneFadeOut = interpolate(frame, [138, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardsOpacity = interpolate(frame, [70, 84], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardsScale = interpolate(frame, [72, 92], [1, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardW = isPortrait ? 275 : 320;
  const cardH = Math.round(cardW * 1.98);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, #192234 0%, ${COLORS.darkBgTop} 72%, #05070B 100%)`,
        overflow: "hidden",
        fontFamily: FONT_SANS,
        opacity: sceneFadeOut,
      }}
    >
      {/* Subtle blueprint grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Red alert ambient glow in Phase A, transitioning to Brand Blue in Phase B */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "46%",
          width: isPortrait ? 840 : 1200,
          height: isPortrait ? 840 : 720,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(239,68,68,${
            0.22 * (1 - phaseBProgress)
          }) 0%, rgba(29,99,255,${0.26 * phaseBProgress}) 45%, transparent 72%)`,
        }}
      />

      {/* Phase A: Real Original Pain Screenshots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: cardsOpacity,
          transform: `scale(${cardsScale})`,
          padding: isPortrait ? "90px 40px" : "48px 80px",
        }}
      >
        <div style={{ marginBottom: isPortrait ? 44 : 28 }}>
          <ChapterEyebrow
            index="BEFORE"
            label="原版学习通 · 早八高频痛点实录"
            frame={frame}
            dark
            accentColor={COLORS.urgentRed}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: isPortrait ? 22 : 44,
          }}
        >
          {PAIN_CARDS.map((card, i) => {
            const ent = spring({
              fps,
              frame: Math.max(0, frame - i * 6),
              config: SPRING_SNAPPY,
            });
            const ty = interpolate(ent, [0, 1], [70, 0]);
            const op = interpolate(ent, [0, 0.5], [0, 1], {
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={card.src}
                style={{
                  width: cardW,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `translateY(${ty}px) rotate(${card.tilt}deg)`,
                  opacity: op,
                }}
              >
                <div
                  style={{
                    width: cardW,
                    height: cardH,
                    borderRadius: 26,
                    overflow: "hidden",
                    border: "2px solid rgba(239, 68, 68, 0.55)",
                    boxShadow: "0 24px 56px rgba(0, 0, 0, 0.55)",
                    position: "relative",
                    backgroundColor: "#0F172A",
                  }}
                >
                  <Img
                    src={staticFile(card.src)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 14,
                      left: "50%",
                      transform: "translateX(-50%)",
                      backgroundColor: "rgba(239, 68, 68, 0.92)",
                      color: "#FFFFFF",
                      fontSize: isPortrait ? 18 : 20,
                      fontWeight: 800,
                      padding: "6px 14px",
                      borderRadius: 999,
                      whiteSpace: "nowrap",
                      boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
                    }}
                  >
                    {card.badge}
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 16,
                    fontSize: isPortrait ? 20 : 22,
                    fontWeight: 600,
                    color: "#CBD5E1",
                    textAlign: "center",
                  }}
                >
                  {card.note}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Laser Sweep Transition */}
      {frame >= 66 && frame <= 96 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: scanY,
            height: 6,
            background:
              "linear-gradient(90deg, transparent, #3B82F6 25%, #93C5FD 50%, #3B82F6 75%, transparent)",
            boxShadow: "0 0 40px 14px rgba(59, 130, 246, 0.55)",
          }}
        />
      )}

      {/* Phase B: Kinetic Transformation Stat "4~5步 → 1步" */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: phaseBProgress,
          transform: `scale(${interpolate(phaseBProgress, [0, 1], [0.88, 1])})`,
          padding: isPortrait ? "0 64px" : "0 120px",
        }}
      >
        <div
          style={{
            fontSize: isPortrait ? 28 : 30,
            fontWeight: 700,
            color: "#60A5FA",
            letterSpacing: "0.14em",
            marginBottom: 20,
          }}
        >
          CHAOXING · 湖南工业大学 ReDesign
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            alignItems: "center",
            gap: isPortrait ? 18 : 36,
          }}
        >
          <span
            style={{
              fontSize: isPortrait ? 92 : 112,
              fontWeight: 900,
              color: "#94A3B8",
              textDecoration: "line-through",
              textDecorationColor: COLORS.urgentRed,
              textDecorationThickness: "8px",
            }}
          >
            4~5 步
          </span>
          <span
            style={{
              fontSize: isPortrait ? 64 : 84,
              fontWeight: 900,
              color: "#60A5FA",
            }}
          >
            {isPortrait ? "↓" : "→"}
          </span>
          <span
            style={{
              fontSize: isPortrait ? 128 : 144,
              fontWeight: 900,
              background: "linear-gradient(135deg, #FFFFFF 0%, #60A5FA 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 12px 32px rgba(29,99,255,0.45))",
            }}
          >
            1 步直达
          </span>
        </div>

        <div
          style={{
            marginTop: 28,
            padding: "14px 30px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.10)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            fontSize: isPortrait ? 28 : 32,
            fontWeight: 700,
            color: "#F8FAFC",
          }}
        >
          「搬家，不瞎删」— 3 大核心流程克制重塑
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
