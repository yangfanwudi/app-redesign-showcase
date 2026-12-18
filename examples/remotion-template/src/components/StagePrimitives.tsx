import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONT_SANS, SPRING_HERO, SPRING_SNAPPY } from "../styles";

export const ChapterEyebrow: React.FC<{
  index: string;
  label: string;
  frame: number;
  dark?: boolean;
  solidDark?: boolean;
  accentColor?: string;
}> = ({
  index,
  label,
  frame,
  dark = false,
  solidDark = false,
  accentColor = COLORS.brandBlue,
}) => {
  const { fps } = useVideoConfig();
  const s = spring({ fps, frame, config: SPRING_SNAPPY });
  const ty = interpolate(s, [0, 1], [16, 0]);
  const op = interpolate(s, [0, 0.6], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 18px",
        borderRadius: 999,
        backgroundColor: solidDark
          ? "rgba(15, 23, 42, 0.88)"
          : dark
          ? "rgba(255, 255, 255, 0.10)"
          : "rgba(255, 255, 255, 0.85)",
        border: solidDark
          ? "1px solid rgba(255, 255, 255, 0.22)"
          : dark
          ? "1px solid rgba(255, 255, 255, 0.16)"
          : "1px solid rgba(29, 99, 255, 0.14)",
        boxShadow:
          dark || solidDark
            ? "0 8px 24px rgba(0, 0, 0, 0.30)"
            : "0 8px 24px rgba(15, 23, 42, 0.06)",
        transform: `translateY(${ty}px)`,
        opacity: op,
        fontFamily: FONT_SANS,
      }}
    >
      <span
        style={{
          fontSize: 18,
          fontWeight: 800,
          color: "#FFFFFF",
          backgroundColor: accentColor,
          borderRadius: 999,
          padding: "2px 10px",
          letterSpacing: "0.04em",
        }}
      >
        {index}
      </span>
      <span
        style={{
          fontSize: 21,
          fontWeight: 700,
          color: dark || solidDark ? "#F1F5F9" : "#1E293B",
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const KineticHeadline: React.FC<{
  lines: string[];
  subline?: string;
  frame: number;
  delay?: number;
  dark?: boolean;
  align?: "left" | "center";
  fontSize?: number;
  subSize?: number;
}> = ({
  lines,
  subline,
  frame,
  delay = 4,
  dark = false,
  align = "left",
  fontSize = 64,
  subSize = 26,
}) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align,
        fontFamily: FONT_SANS,
      }}
    >
      {lines.map((line, i) => {
        const s = spring({
          fps,
          frame: Math.max(0, frame - delay - i * 4),
          config: SPRING_HERO,
        });
        const y = interpolate(s, [0, 1], [36, 0]);
        const op = interpolate(s, [0, 0.55], [0, 1], {
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              fontSize,
              fontWeight: 900,
              lineHeight: 1.18,
              letterSpacing: "-0.02em",
              color: dark ? COLORS.darkInk : COLORS.lightInk,
              transform: `translateY(${y}px)`,
              opacity: op,
            }}
          >
            {line}
          </div>
        );
      })}
      {subline && (
        <div
          style={{
            marginTop: 18,
            fontSize: subSize,
            fontWeight: 500,
            lineHeight: 1.48,
            color: dark ? COLORS.darkSub : COLORS.lightSub,
            maxWidth: 740,
            opacity: interpolate(
              Math.max(0, frame - delay - lines.length * 4),
              [0, 14],
              [0, 1],
              { extrapolateRight: "clamp" }
            ),
            transform: `translateY(${interpolate(
              Math.max(0, frame - delay - lines.length * 4),
              [0, 14],
              [14, 0],
              { extrapolateRight: "clamp" }
            )}px)`,
          }}
        >
          {subline}
        </div>
      )}
    </div>
  );
};

export const FeaturePill: React.FC<{
  dotColor?: string;
  text: string;
  frame: number;
  delay?: number;
  dark?: boolean;
}> = ({
  dotColor = COLORS.brandBlue,
  text,
  frame,
  delay = 14,
  dark = false,
}) => {
  const { fps } = useVideoConfig();
  const s = spring({
    fps,
    frame: Math.max(0, frame - delay),
    config: SPRING_SNAPPY,
  });
  const op = interpolate(s, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });
  const x = interpolate(s, [0, 1], [20, 0]);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "13px 22px",
        borderRadius: 18,
        backgroundColor: dark
          ? "rgba(24, 28, 36, 0.86)"
          : "rgba(255, 255, 255, 0.88)",
        border: dark
          ? "1px solid rgba(255, 255, 255, 0.14)"
          : "1px solid rgba(15, 23, 42, 0.08)",
        boxShadow: dark
          ? "0 12px 32px rgba(0,0,0,0.35)"
          : "0 12px 28px rgba(15, 23, 42, 0.08)",
        opacity: op,
        transform: `translateX(${x}px)`,
        fontFamily: FONT_SANS,
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: "50%",
          backgroundColor: dotColor,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: 22,
          fontWeight: 600,
          color: dark ? "#E2E8F0" : "#1E293B",
        }}
      >
        {text}
      </span>
    </div>
  );
};

/** Deterministic floating snow or fireplace embers background */
export const AmbientParticles: React.FC<{
  frame: number;
  mode: "snow" | "ember";
  width: number;
  height: number;
  count?: number;
}> = ({ frame, mode, width, height, count = 28 }) => {
  const items = Array.from({ length: count }, (_, idx) => {
    const seedX = ((idx * 137.508) % 100) / 100;
    const seedY = ((idx * 61.803) % 100) / 100;
    const size = 4 + ((idx * 7) % 8);
    const speed = mode === "snow" ? 1.2 + (idx % 5) * 0.45 : -(1.5 + (idx % 5) * 0.55);
    const xBase = seedX * width + Math.sin(frame * 0.03 + idx) * 24;
    const rawY = (seedY * height + frame * speed) % height;
    const y = rawY < 0 ? rawY + height : rawY;
    const alpha =
      mode === "snow"
        ? 0.28 + ((idx % 4) * 0.12)
        : 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.09 + idx));

    return (
      <div
        key={idx}
        style={{
          position: "absolute",
          left: xBase,
          top: y,
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor:
            mode === "snow"
              ? `rgba(255, 255, 255, ${alpha})`
              : `rgba(251, 146, 60, ${alpha})`,
          boxShadow:
            mode === "ember"
              ? `0 0 ${size * 2}px rgba(245, 158, 11, 0.55)`
              : "none",
          pointerEvents: "none",
        }}
      />
    );
  });

  return <>{items}</>;
};
