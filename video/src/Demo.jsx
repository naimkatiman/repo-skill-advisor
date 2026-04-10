import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import { Intro } from './scenes/Intro';
import { Problem } from './scenes/Problem';
import { Pipeline } from './scenes/Pipeline';
import { Commands } from './scenes/Commands';
import { Scoring } from './scenes/Scoring';
import { DemoOutput } from './scenes/DemoOutput';
import { Stats } from './scenes/Stats';
import { Outro } from './scenes/Outro';

// 30fps x 60s = 1800 frames total
// Each scene ~210-240 frames (~7-8 seconds)

export const Demo = () => {
  return (
    <div style={{ width: '100%', height: '100%', background: '#0d1117' }}>
      <Sequence from={0} durationInFrames={210} name="Intro">
        <Intro />
      </Sequence>
      <Sequence from={210} durationInFrames={240} name="Problem">
        <Problem />
      </Sequence>
      <Sequence from={450} durationInFrames={270} name="Pipeline">
        <Pipeline />
      </Sequence>
      <Sequence from={720} durationInFrames={240} name="Commands">
        <Commands />
      </Sequence>
      <Sequence from={960} durationInFrames={240} name="Scoring">
        <Scoring />
      </Sequence>
      <Sequence from={1200} durationInFrames={240} name="DemoOutput">
        <DemoOutput />
      </Sequence>
      <Sequence from={1440} durationInFrames={180} name="Stats">
        <Stats />
      </Sequence>
      <Sequence from={1620} durationInFrames={180} name="Outro">
        <Outro />
      </Sequence>
    </div>
  );
};
