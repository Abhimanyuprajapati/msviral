import React, { FC, useEffect, useState } from 'react';
import { format } from 'date-fns';
import styles from './styles.module.scss';
import { VideoCard } from '../VideoCard';
import { useWindowSize } from '../../hooks';

function timeToSeconds(timeString: string) {
  // Split the time string by colon to separate hours, minutes, and seconds
  const [hours, minutes, seconds] = timeString
    .split(':')
    .map((part) => parseInt(part, 10));

  // Calculate total seconds
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  return totalSeconds ?? 0;
}

interface Props {
  selectedVideo: any;
  onClose: any;
  videos: any;
  onExpand: any;
}

export const ExpandedVideoCard: FC<Props> = ({
  selectedVideo,
  onClose,
  videos,
  onExpand,
}) => {
  const [startTime, setStartTime] = useState(selectedVideo?.start_times?.[0]);
  const { width } = useWindowSize();

  useEffect(() => {
    setStartTime(selectedVideo?.start_times?.[0]);
  }, [selectedVideo]);

  return (
    <div className={styles.vCard}>
      <img
        src="https://fabricresourceshub.blob.core.windows.net/assets/dai_close_icon.png"
        alt="close-icon"
        className={styles.closeIcon}
        onClick={onClose}
      />

      <div className={styles.videoWithTranscriptContainer}>
        <div className={styles.iframeVideoContainer}>
          <div
            style={{
              position: 'relative',
              height: width > 1400 ? 400 : 300,
              overflow: 'hidden',
              borderRadius: 8,
            }}
          >
            <iframe
              src={`https://www.videoindexer.ai/embed/player/${
                selectedVideo?.acc_id
              }/${selectedVideo?.video_id}?accessToken=${
                selectedVideo?.accessToken
              }&locale=en&location=eastus&t=${timeToSeconds(startTime)}`}
              allowFullScreen
              width="640"
              height="360"
              title={selectedVideo.name}
              style={{
                border: 'none',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                height: width > 1400 ? 400 : 300,
                maxWidth: '100%',
                borderRadius: 8,
              }}
            ></iframe>
          </div>
          <div className={styles.title}>{selectedVideo.video_name}</div>
          <div
            style={{
              fontWeight: 'normal',
              paddingBottom: 12,
            }}
          >
            {selectedVideo?.createdAt &&
              format(selectedVideo?.createdAt, 'MMMM do, yyyy')}
          </div>
        </div>
        <div className={styles.transcriptContainer}>
          <div className={styles.header}>Transcript</div>
          <div className={styles.transcripts}>
            {selectedVideo?.transcript_texts?.map((t: string, i: number) => (
              <div
                className={styles.transcript}
                onClick={() => setStartTime(selectedVideo?.start_times?.[i])}
              >
                <div className={styles.timestamp}>
                  {selectedVideo?.start_times?.[i]}
                </div>{' '}
                <div>{t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.videoContainer}>
        {videos?.map((v: any) => (
          <VideoCard data={v} onExpand={() => onExpand(v)} />
        ))}
      </div>
    </div>
  );
};
