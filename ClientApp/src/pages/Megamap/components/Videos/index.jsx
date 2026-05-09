import React, { useEffect, useContext } from 'react';
import { HistoryContext } from '../../../../context/historyContext';
import styles from './Videos.module.scss';
import { useSelector } from 'react-redux';

const Videos = (props) => {
  const { filteredVideos, videos, filteredDemosLoading } = useSelector(
    (state) => state.demo
  );

  const { setState } = useContext(HistoryContext);

  useEffect(() => {
    if (props?.state) setState(props?.state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  return (
    <div className={styles['demo-tv']}>
      <div className={styles['carousel-wrapper']}>
        {!filteredDemosLoading &&
          Array.isArray(filteredVideos) &&
          !filteredVideos?.length && (
            <div className={styles['no-filtered-demos']}>No videos found.</div>
          )}
        <div className={styles['carousel-grid']}>
          {!filteredDemosLoading &&
            (
              (filteredVideos?.length && filteredVideos) ||
              (videos?.length && videos) ||
              []
            )?.map(({ demo, name, link }, id) => {
              return (
                <div className={styles['demo-item']} key={id}>
                  <div className={styles.scrollable}>
                    <div className={styles['demo-item-content']}>
                      <div className={styles.media}>
                        <div style={{ maxWidth: 640 }}>
                          <div className={styles['iframe-wrapper']}>
                            <iframe
                              src={link}
                              width="640"
                              height="360"
                              allowFullScreen
                              title={demo + name}
                              className={styles.iframe}
                            ></iframe>
                          </div>
                        </div>
                      </div>
                      <div className={styles.content}>
                        <p className={styles.title}>{demo}</p>
                        <p className={styles.label}>{name}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default Videos;
