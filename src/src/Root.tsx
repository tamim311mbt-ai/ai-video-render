import React from 'react';
import {Composition} from 'remotion';
import {VideoComposition} from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MyVideo"
      component={VideoComposition}
      durationInFrames={1800}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
