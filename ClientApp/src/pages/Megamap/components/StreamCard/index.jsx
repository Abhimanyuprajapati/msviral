import { useEffect, useContext, useState } from 'react';

import { HistoryContext } from '../../../../context/historyContext';
import styles from './ShortsCard.module.scss';
import { ChatBot } from '../../../../components/ChatBot';
import { useWindowSize } from '../../../../hooks/useWindowSize';
import { Video } from '../../../../components/MKPlayer';
import { AuthContext } from '../../../../context/authContext';
import { useDispatch, useSelector } from 'react-redux';
import { setIsChatOpen } from '../../../../slices';
import { DemosContext } from '../../../../context/demosContext';

const { QUESTIONS_FOR_DEMOS, QUESTIONS_FOR_VIDEOS, QUESTIONS_FOR_SHORTS } =
  window.config;

const handleMouseOver = () => {
  const elements = document.querySelectorAll('video[id^="mkplayer"]');

  elements.forEach((element) => {
    element.play();
  });
};

const getFormattedDate = (date) => {
  const separatedDate = date.split('T')[0].split('-');
  return `${separatedDate[1]}/${separatedDate[2]}/${separatedDate[0]}`;
};

// const handleLike = async (demoId, demoType, liked) => {
//   const obj = {
//     demoId: demoId,
//     userId: 1,
//     demoType: demoType,
//     like: liked,
//   };
//   await services.addFavorite(obj);
// };

const StreamCard = (props) => {
  const { trackDemoDW, trackDemo, trackPOCVW, trackPOC } =
    useContext(AuthContext);
  const { setState } = useContext(HistoryContext);
  const dispatch = useDispatch();
  const [selectedCard, setSelectedCard] = useState(null);
  const { isChatOpen } = useSelector((state) => state.demo);
  const { messages, setMessages } = useContext(DemosContext);
  const { selectedMenuItem } = useSelector((state) => state.nav);
  const { width } = useWindowSize();

  const [hoveredCard, setHoveredCard] = useState(null);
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
      handleMouseOver();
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
              ${selectedCard === demo.ids && styles.expanded}`}
                key={demo.ids}
              >
                <div className={styles['demo-item-content']}>
                  <div className={styles.media}>
                    <div
                      key={`${demo.id}`}
                      className={styles.box}
                      dangerouslySetInnerHTML={{
                        __html: demo?.link,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      height: '100%',
                      gap: 8,
                    }}
                  >
                    <div>
                      <div className={styles.header}>
                        {demo?.launchDate && (
                          <p className={styles.date}>
                            {getFormattedDate(demo.launchDate)}
                          </p>
                        )}
                        <p className={styles.title}>{demo?.name}</p>
                      </div>
                      <div className={styles.content}>
                        <div
                          className={`${styles.description} 
                        ${
                          selectedCard !== demo.ids &&
                          styles.ellipsisDescription
                        }
                        `}
                        >
                          {demo?.description}
                        </div>
                        {demo?.description && (
                          <div
                            onClick={() =>
                              setSelectedCard(
                                selectedCard === demo.ids ? null : demo.ids
                              )
                            }
                            className={styles.viewMore}
                          >
                            Read {selectedCard === demo.ids ? 'Less' : 'More'}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={styles.footer}>
                      {demo.links?.length > 0 && (
                        <div className={styles.links}>
                          {demo.links
                            .filter((l) => l?.url)
                            .map((link, i) => (
                              <>
                                <div
                                  title={link?.title}
                                  key={i}
                                  className={styles.link}
                                  onClick={() => {
                                    if (
                                      demo?.name?.toLowerCase().includes('poc')
                                    ) {
                                      link?.title
                                        ?.toLowerCase()
                                        ?.includes('download')
                                        ? trackPOC(demo?.title)
                                        : trackPOCVW(demo?.title);
                                    } else {
                                      link?.title
                                        ?.toLowerCase()
                                        ?.includes('download')
                                        ? trackDemoDW(demo?.title)
                                        : trackDemo(demo?.title);
                                    }
                                  }}
                                >
                                  <a
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {link?.title}
                                  </a>
                                  {/* Add the pipe sign if not the last link */}{' '}
                                  <span>
                                    {i !==
                                      demo.links?.filter((l) => l?.url).length -
                                        1 && '|'}
                                  </span>
                                </div>
                              </>
                            ))}
                        </div>
                      )}
                      {/* <div key={demo.id} className={styles.buttonWrapper}>
                        <LikeButton
                          demoId={demo.id}
                          demoType={demo.type}
                          isLiked={demo.isLiked}
                        />
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            ))
          : columns?.length - 1 === columnIndex && (
              <>
                {/* {messages?.length > 0 && isChatOpen && (
                  <div className={styles['chatbot-wrapper']}>
                    <ChatBot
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
                    />
                  </div>
                )} */}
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
    setHoveredCard(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  return (
    <div className={styles['container']}>
      <div className={styles['carousel-wrapper']}>
        <div className={styles.gridContainer}>
          {createCardStructure(
            props?.data.map((d, ids) => ({ ...d, ids })),
            width > 1550 ? 5 : 4
          )}
        </div>
      </div>
    </div>
  );
};

export default StreamCard;
