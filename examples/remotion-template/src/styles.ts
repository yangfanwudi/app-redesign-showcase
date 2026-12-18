import React from "react";

export const FONT_SANS =
  '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif';

export const SPRING_HERO = {
  damping: 16,
  stiffness: 115,
  mass: 0.9,
};

export const SPRING_SNAPPY = {
  damping: 18,
  stiffness: 180,
  mass: 0.75,
};

export const SPRING_SOFT = {
  damping: 22,
  stiffness: 85,
  mass: 1.0,
};

export const COLORS = {
  brandBlue: "#1D63FF",
  brandGlow: "#3B82F6",
  urgentRed: "#EF4444",
  urgentDarkRed: "#F87171",
  successGreen: "#10B981",
  warmAmber: "#F59E0B",
  lightBgTop: "#F2F6FF",
  lightBgBot: "#E3ECFD",
  lightInk: "#0F172A",
  lightSub: "#475569",
  darkBgTop: "#090D14",
  darkBgBot: "#121824",
  darkInk: "#F8FAFC",
  darkSub: "#94A3B8",
};

export type StageProps = {
  isPortrait: boolean;
} & Record<string, unknown>;
