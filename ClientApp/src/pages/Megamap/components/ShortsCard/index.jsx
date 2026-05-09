import { useEffect, useContext, useState } from 'react';

import { HistoryContext } from '../../../../context/historyContext';
import styles from './ShortsCard.module.scss';
import { ChatBot } from '../../../../components/ChatBot';
import { useWindowSize } from '../../../../hooks/useWindowSize';
import { Video } from '../../../../components/MKPlayer';
import ShortsDetails from '../Shorts/ShortDetails';
import { useDispatch, useSelector } from 'react-redux';
import { setIsChatOpen, setSelectedShortsDemo } from '../../../../slices';
import { DemosContext } from '../../../../context/demosContext';

const { QUESTIONS_FOR_DEMOS, QUESTIONS_FOR_VIDEOS, QUESTIONS_FOR_SHORTS } =
  window.config;

const handleMouseOver = () => {
  const elements = document.querySelectorAll('video[id^="mkplayer"]');

  elements.forEach((element) => {
    element.play();
  });
};

const ShortsCard = (props) => {
  const { setState } = useContext(HistoryContext);
  const [selectedCard, setSelectedCard] = useState(null);
  const { isChatOpen, selectedShortsDemo } = useSelector((state) => state.demo);
  const { messages, setMessages } = useContext(DemosContext);
  const dispatch = useDispatch();
  const { selectedMenuItem } = useSelector((state) => state.nav);
  const { width } = useWindowSize();
  const [hoveredCard, setHoveredCard] = useState(null);
  const handleVideoClick = (demo, e) => {
    dispatch(setSelectedShortsDemo(demo));
    if (!e) e = window.event;
    e.cancelBubble = true;
    if (e.stopPropagation) e.stopPropagation();
  };

  useEffect(() => {
    dispatch(setSelectedShortsDemo(null));
    setHoveredCard(null);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  // const [messages, setMessages] = useState(initialMessages);

  function createCardStructure(cards, columnCount) {
    // if (isChatOpen) {
    //   columnCount = columnCount + 1;
    // }
    // create an empty array for each column
    const columns = Array.from({ length: columnCount }, () => []);
    let columnIndex = 0;
    for (let i = 0; i < cards.length; i++) {
      // Check if the flag is true and this is the last column
      if (isChatOpen && columnIndex === columnCount - 1) {
        // Move to the next row (increment columnIndex and reset it to 0 if necessary)
        columnIndex = (columnIndex + 1) % columnCount;
      }

      // Push a new card into the appropriate column
      columns[columnIndex].push(cards[i]);

      // Move to the next column (increment columnIndex and reset it to 0 if necessary)
      columnIndex = (columnIndex + 1) % columnCount;
    }

    return columns.map((column, columnIndex) => (
      <div
        className={`${styles.col} ${!column?.length && styles.chatBotCol} col`}
        key={`col-${columnIndex}`}
      >
        {column?.length > 0
          ? column?.map((demo) => (
              <div
                className={`${styles['demo-item']}
              ${selectedCard === demo.id && styles.expanded}`}
                key={demo.id}
              >
                <div className={styles['demo-item-content']}>
                  <div
                    className={styles.media}
                    style={{
                      ...(demo?.link &&
                        {
                          // height: '100%',
                        }),
                    }}
                  >
                    {demo?.link && demo?.thumbnailUrl ? (
                      <>
                        <div
                          style={{
                            display: 'block',
                          }}
                          onMouseOver={() => {
                            setHoveredCard(demo?.id);
                            handleMouseOver(demo?.id, 'shorts');
                          }}
                        >
                          {/* <img src={demo?.thumbnailUrl} alt={demo?.title} /> */}
                        </div>

                        <Video
                          hidden={false}
                          id={demo?.id}
                          src={demo?.link}
                          autoPlay={true}
                          hoveredCard={hoveredCard}
                        />
                      </>
                    ) : (
                      <Video id={demo?.id} src={demo?.link} autoPlay={false} />
                    )}
                    {/* {demo?.link ? (
                      <Video id={demo?.id} src={demo?.link} autoPlay={false} />
                    ) : (
                      <img src={demo?.mediaLink} alt={demo?.title} />
                    )} */}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      // height: '40%',
                      flex: 1,
                      gap: 8,
                    }}
                  >
                    <div
                      onClick={(e) => handleVideoClick(demo, e)}
                      style={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div className={styles.header}>
                          <p className={styles.title}>{demo?.demo}</p>
                        </div>

                        {demo?.name && (
                          <p className={styles.subTitle}>{demo?.name}</p>
                        )}
                      </div>
                      {demo?.description && (
                        <div className={styles.content}>
                          <div
                            className={`${styles.description} 
                        ${
                          selectedCard !== demo.id && styles.ellipsisDescription
                        }
                        `}
                          >
                            {demo.description}
                          </div>
                          <div
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedCard(
                                selectedCard === demo.id ? null : demo.id
                              );
                            }}
                            className={styles.viewMore}
                          >
                            Read {selectedCard === demo.id ? 'Less' : 'More'}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          : columns?.length - 1 === columnIndex && (
              <>
                {messages?.length > 0 && isChatOpen && (
                  <div className={styles['chatbot-wrapper']}>
                    {/* <ChatBot
                      messages={messages}
                      setMessages={setMessages}
                      selectedMenu={selectedMenuItem?.keyPath?.slice(-1)?.[0]}
                      questions={
                        selectedMenuItem?.keyPath?.slice(-1)?.[0] === 'shorts'
                          ? QUESTIONS_FOR_SHORTS
                          : selectedMenuItem?.keyPath?.slice(-1)?.[0] === 'tv'
                          ? QUESTIONS_FOR_VIDEOS
                          : QUESTIONS_FOR_DEMOS
                      }
                    /> */}
                  </div>
                )}
              </>
            )}
      </div>
    ));
  }

  useEffect(() => {
    if (props?.state) setState(props?.state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    if (!selectedMenuItem) {
      dispatch(setIsChatOpen(true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  return selectedShortsDemo ? (
    <ShortsDetails
      props={props}
      demo={selectedShortsDemo}
      onClose={() => dispatch(setSelectedShortsDemo(null))} // Close the detail)s
    />
  ) : (
    <div className={styles['container']}>
      <div className={styles['carousel-wrapper']}>
        <div className={styles.gridContainer}>
          {createCardStructure(props?.data, width > 1550 ? 5 : 4)}
        </div>
      </div>
    </div>
  );
};

export default ShortsCard;
