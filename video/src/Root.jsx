import React from 'react';
import { Composition } from 'remotion';
import { Demo } from './Demo';

export const RemotionRoot = () => {
  return (
    <Composition
      id="DemoVideo"
      component={Demo}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
