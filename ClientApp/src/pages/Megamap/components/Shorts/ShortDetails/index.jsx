import React, { useContext } from 'react';
import { HistoryContext } from '../../../../../context/historyContext';
import styles from './styles.module.scss';
import { Video } from '../../../../../components/MKPlayer';
import { setSelectedShortsDemo } from '../../../../../slices';
import { useDispatch, useSelector } from 'react-redux';

const ShortsDetails = (props, demo) => {
  const { filteredShorts, shorts, filteredShortsLoading, selectedShortsDemo } =
    useSelector((state) => state.demo);
  const dispatch = useDispatch();
  const { state } = useContext(HistoryContext);

  const handleVideoItemClick = (demo) => {
    dispatch(setSelectedShortsDemo(demo));
  };

  return (
    <div className={styles['panel']}>
      <div className={styles['media']}>
        <div className={styles.videoWrapper}>
          <Video
            key={selectedShortsDemo.id}
            id={selectedShortsDemo.id}
            src={selectedShortsDemo.link}
            autoPlay={true}
            height={'55vh'}
          />
        </div>
        <div style={{ padding: 0 }}>
          <p className={styles['videoDemo']}>{selectedShortsDemo?.demo}</p>
          <p className={styles['videoName']}>{selectedShortsDemo?.name}</p>
        </div>
        {selectedShortsDemo?.description && (
          <p className={styles['videoDescription']}>
            {selectedShortsDemo.description}
          </p>
        )}
      </div>
      <div className={styles['mediaList']}>
        <div className={styles['demoShortsd']}>
          <div className={styles['carouselWrapperd']}>
            <div className={styles['carouseld']}>
              {!filteredShortsLoading &&
                Array.isArray(filteredShorts) &&
                !filteredShorts?.length && (
                  <div className={styles['no-filtered-demos']}>
                    No shorts found.
                  </div>
                )}

              {!filteredShortsLoading &&
                (
                  (filteredShorts?.length &&
                    (state?.shortIds?.length > 0
                      ? filteredShorts?.filter((s) =>
                          state?.shortIds.includes(s.id)
                        )
                      : filteredShorts)) ||
                  (shorts?.length &&
                    (state?.shortIds?.length > 0
                      ? shorts?.filter((s) => state?.shortIds.includes(s.id))
                      : shorts)) ||
                  []
                )
                  ?.filter((s) => s.name !== selectedShortsDemo.name)
                  ?.map((demo) => {
                    return (
                      <div
                        className={styles['flexContainer']}
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleVideoItemClick(demo)}
                      >
                        <div className={styles['demo-itemd']} key={demo?.id}>
                          <div className={styles['scrollableItemd']}>
                            <div className={styles['video-item-content']}>
                              <img
                                style={{
                                  height: '100%',
                                  width: '100%',
                                  borderRadius: 8,
                                }}
                                src={demo?.thumbnailUrl}
                                alt={demo?.demo + demo?.name}
                              />
                              {/* <Video id={id} src={link} autoPlay={true} /> */}
                            </div>
                          </div>
                        </div>
                        <div>
                          <p
                            style={{
                              fontSize: 16,
                              fontFamily: 'SegoeUISemiBold',
                              fontWeight: 600,
                              padding: 0,
                            }}
                          >
                            {demo?.demo}
                          </p>
                          <p
                            style={{
                              fontSize: 13,
                              wordWrap: 'break-word',
                              padding: 0,
                              color: '#6F6F6F',
                            }}
                          >
                            {demo?.name}
                          </p>
                          {demo?.description && (
                            <div className={styles['description']}>
                              <p>{demo?.description}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortsDetails;
