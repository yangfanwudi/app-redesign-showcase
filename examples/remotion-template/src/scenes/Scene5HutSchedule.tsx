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

export const Scene5HutSchedule: React.FC<StageProps> = ({ isPortrait }) => {
  const frame = useCurrentFrame(); // 0..180 (global 720..900)
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [168, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroSpring = spring({ fps, frame, config: SPRING_HERO });
  const phoneY =
    interpolate(heroSpring, [0, 1], [110, 0]) + Math.sin(frame * 0.04) * 4;

  // Timeline:
  // 0..38: 07_schedule_light (全部课表)
  // 38..52: crossfade to 12_import_light (导入课表 · 湖南工业大学 智慧工大 / 超级工大)
  // 72: tap ripple on "授权智慧工大并同步课表" (x=50, y=93.8)
  // 76..90: crossfade to 14_import_done (课表同步成功 · 5 门课程)
  const toImport = interpolate(frame, [38, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toSyncDone = interpolate(frame, [76, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const baseImg =
    frame < 76 ? "assets/07_schedule_light.png" : "assets/12_import_light.png";
  const nextImg =
    frame < 76 ? "assets/12_import_light.png" : "assets/14_import_done.png";
  const cross = frame < 76 ? toImport : toSyncDone;

  const rotY =
    interpolate(heroSpring, [0, 1], [-14, isPortrait ? 0 : -8]) +
    Math.sin(frame * 0.035) * 2;

  const phoneW = isPortrait ? 510 : 412;

  const statusText =
    frame < 42
      ? "公共楼 302 · 崇仁楼 405 · 电气楼 101 真实课表"
      : frame < 80
      ? "一键兼容「智慧工大」教务与「超级工大 SuperHUT」口令"
      : "5 门课程导入完成 · 自动关联学习通课堂签到";

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(155deg, #EEF4FF 0%, #DFEBFF 52%, #D4E4FF 100%)",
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
            padding: "102px 52px 92px",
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
              index="04"
              label="湖南工业大学 · 专属教务适配"
              frame={frame}
              accentColor={COLORS.brandBlue}
            />
            <KineticHeadline
              lines={["智慧工大 / 超级工大", "课表 3 秒一键导入"]}
              subline="打通跨平台课表与课堂签到，不再两边来回切换查教室"
              frame={frame}
              align="center"
              fontSize={58}
              subSize={25}
            />
          </div>

          <PhoneMockup3D
            screenAsset={baseImg}
            nextScreenAsset={nextImg}
            crossfade={cross}
            width={phoneW}
            translateY={phoneY}
            rotateY={rotY}
            shadowVariant="glow"
            tapCue={{ frame, tapFrame: 72, xPct: 50, yPct: 93.8 }}
          />

          <FeaturePill
            dotColor={frame >= 80 ? COLORS.successGreen : COLORS.brandBlue}
            text={statusText}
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
            gap: 92,
          }}
        >
          <div
            style={{
              flex: 1,
              maxWidth: 720,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 26,
            }}
          >
            <ChapterEyebrow
              index="04"
              label="湖南工业大学 · 专属教务适配"
              frame={frame}
              accentColor={COLORS.brandBlue}
            />
            <KineticHeadline
              lines={["智慧工大 / 超级工大", "课表一键同步导入"]}
              subline="贴合湖南工业大学真实教学楼宇与排课习惯，支持 SSO、分享口令与 .ics 日历，同步后自动绑定学习通签到提醒。"
              frame={frame}
              align="left"
              fontSize={68}
              subSize={26}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <FeaturePill
                dotColor={frame >= 80 ? COLORS.successGreen : COLORS.brandBlue}
                text={statusText}
                frame={frame}
                delay={14}
              />
              <FeaturePill
                dotColor={COLORS.brandBlue}
                text="参考 GitHub「超级工大 SuperHUT」生态习惯进行本地化"
                frame={frame}
                delay={22}
              />
            </div>
          </div>

          <PhoneMockup3D
            screenAsset={baseImg}
            nextScreenAsset={nextImg}
            crossfade={cross}
            width={phoneW}
            translateY={phoneY}
            rotateY={rotY}
            shadowVariant="glow"
            tapCue={{ frame, tapFrame: 72, xPct: 50, yPct: 93.8 }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
