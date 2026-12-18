import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { StageProps } from "./styles";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2HeroCheckin } from "./scenes/Scene2HeroCheckin";
import { Scene3HomeworkCourse } from "./scenes/Scene3HomeworkCourse";
import { Scene4MsgDiscover } from "./scenes/Scene4MsgDiscover";
import { Scene5HutSchedule } from "./scenes/Scene5HutSchedule";
import { Scene6DayNight } from "./scenes/Scene6DayNight";
import { Scene7Finale } from "./scenes/Scene7Finale";

export const PromoMaster: React.FC<StageProps> = ({ isPortrait }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090D14" }}>
      <Audio src={staticFile("assets/bgm.wav")} volume={0.95} />

      <Sequence from={0} durationInFrames={150}>
        <Scene1Hook isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={150} durationInFrames={210}>
        <Scene2HeroCheckin isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={360} durationInFrames={180}>
        <Scene3HomeworkCourse isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={540} durationInFrames={180}>
        <Scene4MsgDiscover isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={720} durationInFrames={180}>
        <Scene5HutSchedule isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={900} durationInFrames={180}>
        <Scene6DayNight isPortrait={isPortrait} />
      </Sequence>

      <Sequence from={1080} durationInFrames={120}>
        <Scene7Finale isPortrait={isPortrait} />
      </Sequence>
    </AbsoluteFill>
  );
};
