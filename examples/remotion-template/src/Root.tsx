import React from "react";
import { Composition } from "remotion";
import { PromoMaster } from "./PromoMaster";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="XuexitongPromoVertical"
        component={PromoMaster}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ isPortrait: true }}
      />
      <Composition
        id="XuexitongPromoLandscape"
        component={PromoMaster}
        durationInFrames={1200}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ isPortrait: false }}
      />
    </>
  );
};
