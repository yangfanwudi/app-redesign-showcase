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
import { COLORS, SPRING_HERO, StageProps } from "../styles";
import { PhoneMockup3D } from "../components/PhoneMockup3D";
import {
  AmbientParticles,
  ChapterEyebrow,
  FeaturePill,
  KineticHeadline,
} from "../components/StagePrimitives";

export const Scene2HeroCheckin: React.FC<StageProps> = ({ isPortrait }) => {
  const frame = useCurrentFrame(); // 0..210 (global 150..360)
  const { fps, width, height } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [198, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroSpring = spring({
    fps,
    frame,
    config: SPRING_HERO,
  });

  const rotY = interpolate(heroSpring, [0, 1], [20, isPortrait ? 0 : 8]) +
    Math.sin(frame * 0.035) * 2.5;
  const rotX = interpolate(heroSpring, [0, 1], [10, 2]);
  const phoneY =
    interpolate(heroSpring, [0, 1], [120, 0]) + Math.sin(frame * 0.045) * 5;

  // Exact beat sync: global 7.20s = 216f -> relative frame 66 ("一键签到" tap!)
  // Phase 0..70: 01_home_light
  // Phase 70..140: crossfade to 08_checkin_success
  // Phase 142..210: settle into 10_home_done_light
  const toSheetOpacity = interpolate(frame, [68, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toDoneOpacity = interpolate(frame, [136, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeBase =
    frame < 136 ? "assets/01_home_light.png" : "assets/08_checkin_success.png";
  const activeNext =
    frame < 136 ? "assets/08_checkin_success.png" : "assets/10_home_done_light.png";
  const activeCross = frame < 136 ? toSheetOpacity : toDoneOpacity;

  const pillText =
    frame < 72
      ? "正在签到 · 仅此一项允许红点提醒"
      : frame < 140
      ? "点击即达 · 无需切课寻找签到入口"
      : "已完成签到 · 状态卡自动回归平静";

  const phoneWidth = isPortrait ? 520 : 418;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${COLORS.lightBgTop} 0%, ${COLORS.lightBgBot} 55%, #D7E5FC 100%)`,
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Minimalist winter backdrop subtle atmospheric layer */}
      <Img
        src={staticFile("assets/winter_min_day.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.14,
          transform: `scale(${1.06 - heroSpring * 0.04})`,
        }}
      />

      <AmbientParticles
        frame={frame}
        mode="snow"
        width={width}
        height={height}
        count={26}
      />

      {isPortrait ? (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "108px 56px 96px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <ChapterEyebrow
              index="01"
              label="早八课前极速快签"
              frame={frame}
              accentColor={COLORS.brandBlue}
            />
            <KineticHeadline
              lines={["打开首页", "一键完成签到"]}
              subline="公共楼 302 · 工程数学C2 · 08:00 陈老师"
              frame={frame}
              align="center"
              fontSize={68}
              subSize={26}
            />
          </div>

          <PhoneMockup3D
            screenAsset={activeBase}
            nextScreenAsset={activeNext}
            crossfade={activeCross}
            width={phoneWidth}
            translateY={phoneY}
            rotateX={rotX}
            rotateY={rotY}
            glintShift={Math.sin(frame * 0.03)}
            shadowVariant="glow"
            tapCue={{
              frame,
              tapFrame: 66,
              xPct: 50,
              yPct: 31.0,
            }}
          />

          <FeaturePill
            dotColor={frame >= 140 ? COLORS.successGreen : COLORS.urgentRed}
            text={pillText}
            frame={frame}
            delay={12}
          />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 110px",
            gap: 96,
          }}
        >
          <PhoneMockup3D
            screenAsset={activeBase}
            nextScreenAsset={activeNext}
            crossfade={activeCross}
            width={phoneWidth}
            translateY={phoneY}
            rotateX={rotX}
            rotateY={rotY}
            glintShift={Math.sin(frame * 0.03)}
            shadowVariant="glow"
            tapCue={{
              frame,
              tapFrame: 66,
              xPct: 50,
              yPct: 31.0,
            }}
          />

          <div
            style={{
              flex: 1,
              maxWidth: 740,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 28,
            }}
          >
            <ChapterEyebrow
              index="01"
              label="早八课前极速快签"
              frame={frame}
              accentColor={COLORS.brandBlue}
            />
            <KineticHeadline
              lines={["打开学习通首页", "一键完成课前签到"]}
              subline="直接把当前进行中的《工程数学C2》置顶为蓝色主卡，邀请码入口升级为高频「扫码签到」。"
              frame={frame}
              align="left"
              fontSize={72}
              subSize={27}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <FeaturePill
                dotColor={COLORS.urgentRed}
                text={pillText}
                frame={frame}
                delay={14}
              />
              <FeaturePill
                dotColor={COLORS.brandBlue}
                text="4~5 步找课程进签到 → 1 步直达完成"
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
