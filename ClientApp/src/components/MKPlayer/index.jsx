import { Player } from './MKPlayer';
import './MKPlayer.scss';

export const Video = ({
  id,
  autoPlay = true,
  src,
  hidden = false,
  loop = false,
  height,
}) => {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        display: hidden ? 'none' : 'block',
        height: height ?? '18vh',
      }}
      className={'container'}
      // onMouseOver={playOnHover ? handleMouseOver : null}
    >
      <Player loop={loop} id={id} src={src} autoPlay={autoPlay} />
    </div>
  );
};
