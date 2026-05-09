import { AzureMediaPlayer } from './azureMediaPlayer';
import './AzureMediaPlayer.scss';
import React from 'react';

export const Video = ({
  id,
  autoPlay,
  src,
  pageType,
  setIsEnded,
  hidden = false,
  hoveredCard = undefined,
}) => {
  return (
    <div
      style={{
        display: hidden ? 'none' : 'block',
        height: hoveredCard !== undefined && '20vh',
      }}
      key={pageType}
      className={'container'}
      // onMouseOver={playOnHover ? handleMouseOver : null}
    >
      <AzureMediaPlayer
        id={id}
        src={src}
        autoPlay={autoPlay}
        setIsEnded={setIsEnded}
        hoveredCard={hoveredCard}
      />
    </div>
  );
};
