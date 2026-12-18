import React from "react";
import { Img, interpolate, staticFile } from "remotion";

export interface TapCueProps {
  /** Frame relative to parent Sequence when tap begins */
  tapFrame: number;
  /** Current frame relative to parent Sequence */
  frame: number;
  /** X coordinate inside screen width (0 to 100%) */
  xPct?: number;
  /** Y coordinate inside screen height (0 to 100%) */
  yPct?: number;
}

export const TapCue: React.FC<TapCueProps> = ({
  tapFrame,
  frame,
  xPct = 50,
  yPct = 32,
}) => {
  const dt = frame - tapFrame;
  if (dt < -12 || dt > 30) return null;

  // Approach phase (-12..0), press (0..6), release ripple (0..28)
  const cursorOpacity = interpolate(
    dt,
    [-12, -4, 14, 24],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pressScale = interpolate(
    dt,
    [-8, 0, 4, 12],
    [1.18, 0.82, 0.92, 1.06],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const rippleRadiusScale = interpolate(
    dt,
    [0, 26],
    [0.4, 2.7],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const rippleOpacity =
    dt >= 0
      ? interpolate(dt, [0, 6, 26], [0, 0.72, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: `${xPct}%`,
        top: `${yPct}%`,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 8,
      }}
    >
      {dt >= 0 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: "3px solid rgba(29, 99, 255, 0.85)",
            backgroundColor: "rgba(59, 130, 246, 0.20)",
            transform: `translate(-50%, -50%) scale(${rippleRadiusScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.55), rgba(147,197,253,0.32))",
          border: "3px solid rgba(29, 99, 255, 0.92)",
          boxShadow: "0 8px 22px rgba(15, 23, 42, 0.28), 0 0 18px rgba(59, 130, 246, 0.45)",
          transform: `scale(${pressScale})`,
          opacity: cursorOpacity,
        }}
      />
    </div>
  );
};

export interface PhoneMockup3DProps {
  /** Primary UI screenshot path relative to public/ */
  screenAsset: string;
  /** Optional second UI screenshot to crossfade onto */
  nextScreenAsset?: string;
  /** Crossfade opacity [0..1] for nextScreenAsset */
  crossfade?: number;
  /** Base width in px (aspect locked at 453 : 912) */
  width?: number;
  /** Center X position or relative layout transform */
  translateX?: number;
  translateY?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  opacity?: number;
  /** Intensity of dynamic glass reflection sheen */
  glintShift?: number;
  /** Ambient floor shadow strength */
  shadowVariant?: "light" | "dark" | "glow";
  /** Optional interactive tap ripple */
  tapCue?: TapCueProps;
}

/**
 * Photorealistic iPhone 17 hardware mockup using exact alpha-matted
 * 1359x2736 Titanium Bezel & calibrated 393x852 inner screen aperture.
 */
export const PhoneMockup3D: React.FC<PhoneMockup3DProps> = ({
  screenAsset,
  nextScreenAsset,
  crossfade = 0,
  width = 453,
  translateX = 0,
  translateY = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  scale = 1,
  opacity = 1,
  glintShift = 0,
  shadowVariant = "light",
  tapCue,
}) => {
  const height = Math.round((width * 912) / 453);

  const dropShadow =
    shadowVariant === "dark"
      ? "0 38px 80px rgba(0, 0, 0, 0.68), 0 10px 26px rgba(0, 0, 0, 0.45)"
      : shadowVariant === "glow"
      ? "0 34px 90px rgba(29, 99, 255, 0.34), 0 12px 30px rgba(15, 23, 42, 0.32)"
      : "0 36px 76px rgba(15, 23, 42, 0.24), 0 12px 24px rgba(15, 23, 42, 0.14)";

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        opacity,
        transform: `perspective(1500px) translate3d(${translateX}px, ${translateY}px, 0px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
        transformStyle: "preserve-3d",
        filter: `drop-shadow(${dropShadow.split(",")[0]})`,
      }}
    >
      {/* Subtle 3D rim thickness illusion under shadow */}
      <div
        style={{
          position: "absolute",
          inset: "1.6% 3.2%",
          borderRadius: "13.5% / 6.7%",
          boxShadow: dropShadow,
          pointerEvents: "none",
        }}
      />

      {/* Exact screen opening calibrated from 1359x2736 alpha mask:
          x=90..1269 (6.6225%..93.3775%), y=90..2646 (3.2895%..96.7105%) */}
      <div
        style={{
          position: "absolute",
          left: "6.58%",
          top: "3.25%",
          width: "86.84%",
          height: "93.50%",
          borderRadius: "13.6% / 6.3%",
          overflow: "hidden",
          backgroundColor: "#0B0E14",
        }}
      >
        <Img
          src={staticFile(screenAsset)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        {nextScreenAsset && crossfade > 0.001 && (
          <Img
            src={staticFile(nextScreenAsset)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              opacity: crossfade,
            }}
          />
        )}

        {tapCue && <TapCue {...tapCue} />}

        {/* Delicate glass specular reflection */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(${115 + glintShift * 18}deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 28%, rgba(255,255,255,0) 48%)`,
            pointerEvents: "none",
            zIndex: 6,
          }}
        />
      </div>

      {/* Real photorealistic iPhone 17 Titanium Shell + Camera Island Overlay */}
      <Img
        src={staticFile("assets/iphone17_bezel_3x.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    </div>
  );
};
