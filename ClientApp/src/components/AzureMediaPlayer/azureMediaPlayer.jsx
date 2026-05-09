import { useEffect, useRef, useState } from 'react';
import './AzureMediaPlayer.scss';

export const AzureMediaPlayer = ({ id, src, style, autoPlay, setIsEnded }) => {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  const myOptions = {
    autoPlay,
    controls: true,
    width: '100%',
    height: '100%',
    muted: true,
    logo: { enabled: false },
    hotKeys: {
      volumeStep: 50,
    },
  };

  useEffect(() => {
    if (!loaded) {
      const script = document.createElement('script');
      script.id = `ampLoaded${id}`;
      script.src = '/azuremediaplayer.min.js';
      script.async = true;
      script.onload = () => ref.current && setLoaded(true);
      document.body.appendChild(script);
    }
  }, [loaded, ref]);

  useEffect(() => {
    if (ref.current && loaded) {
      // @ts-ignore
      // eslint-disable-next-line no-undef
      const myPlayer = amp('azuremediaplayer' + id, myOptions);
      myPlayer.src([
        {
          src,
          type: 'application/vnd.ms-sstr+xml',
          // protectionInfo: [{ type: 'AES' }],
        },
      ]);
      myPlayer.addEventListener('ended', () => {
        setIsEnded?.(true);
      });
      myPlayer?.play?.();
      return () => {
        ref.current = null;
        myPlayer.dispose();
      };
    }
    // @ts-ignore
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, loaded]);

  return (
    <>
      <div className={'azureMediaPlayerWrapper'} style={style}>
        {/* {!loaded && (
          <p className={'text'}>Downloading Azure Media Service Client</p>
        )} */}
        <video
          ref={ref}
          id={'azuremediaplayer' + id}
          className={`azuremediaplayer amp-default-skin amp-big-play-centered `}
        >
          Your browser does not support HTML5 videos.
        </video>
      </div>
    </>
  );
};
