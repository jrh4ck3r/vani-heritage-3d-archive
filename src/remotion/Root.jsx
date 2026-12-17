import React from 'react';
import { Composition } from 'remotion';
import { ArtifactShowcase, SHOWCASE_DURATION } from './ArtifactShowcase';

export const RemotionRoot = () => {
  return (
    <Composition
      id="ArtifactShowcase"
      component={ArtifactShowcase}
      durationInFrames={SHOWCASE_DURATION}
      fps={30}
      width={1280}
      height={720}
    />
  );
};
