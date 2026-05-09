import React, { FC } from 'react';
import { format } from 'date-fns';
import styles from './styles.module.scss';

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
  data: any;
  onExpand: any;
}

export const VideoCard: FC<Props> = ({ data, onExpand }) => {
  return (
    <div className={styles.vCard} key={data?.video_id} onClick={onExpand}>
      <div>
        <div
          style={{
            position: 'relative',
            paddingBottom: '56.25%',
            height: 0,
            overflow: 'hidden',
            borderRadius: 8,
          }}
        >
          <iframe
            src={`https://www.videoindexer.ai/embed/player/${data?.acc_id}/${
              data?.video_id
            }?accessToken=${
              data?.accessToken
            }&locale=en&location=eastus&t=${timeToSeconds(
              data?.start_times?.[0]
            )}`}
            allowFullScreen
            width="640"
            height="360"
            title={data.name}
            style={{
              border: 'none',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              height: '100%',
              maxWidth: '100%',
              borderRadius: 8,
            }}
          ></iframe>
        </div>
        <div className={styles.title}>{data?.video_name ?? data.name}</div>
        {data?.createdAt && (
          <div
            style={{
              fontWeight: 'normal',
              padding: '0 4px',
              textAlign: 'center',
            }}
          >
            {data?.createdAt && format(data?.createdAt, 'MMMM do, yyyy')}
          </div>
        )}
      </div>
    </div>
  );
};
