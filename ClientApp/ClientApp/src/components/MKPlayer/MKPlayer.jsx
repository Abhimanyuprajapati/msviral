import { useEffect, useRef, useMemo } from 'react';
import './MKPlayer.scss';
import * as MKPlayerSDK from '@mediakind/mkplayer';
import { MKPlayerType, MKStreamType } from '@mediakind/mkplayer';
import '@mediakind/mkplayer/mkplayer-ui.css';

export const Player = ({ id, src, autoPlay, loop }) => {
  const vContainerRef = useRef(null);

  const playerConfig = useMemo(
    () => ({
      key: 'd0167b1c-9767-4287-9ddc-e0fa09d31e02',
      playback: {
        seeking: true,
        muted: true,
        autoplay: autoPlay,
        preferredTech: [
          { player: MKPlayerType.Html5, streaming: MKStreamType.Hls },
          { player: MKPlayerType.Native, streaming: MKStreamType.Hls },
        ],
      },
      ui: true,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [autoPlay]
  );

  const sourceConfig = useMemo(
    () => ({
      hls: src,
    }),
    [src]
  );

  useEffect(() => {
    if (!vContainerRef.current) return;

    const playerInstance = new MKPlayerSDK.MKPlayer(
      vContainerRef.current,
      playerConfig
    );
    playerInstance
      .load(sourceConfig)
      .then(() => {
        // Add playbackfinished event listener
        playerInstance.on('playbackfinished', () => {
          playerInstance.play();
        });
      })
      .catch((error) => {
        console.error('Error while loading source:', error);
      });

    return () => {
      playerInstance.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerConfig, sourceConfig, loop]);

  return <div ref={vContainerRef} className="videoWrapper" id={id}></div>;
};
