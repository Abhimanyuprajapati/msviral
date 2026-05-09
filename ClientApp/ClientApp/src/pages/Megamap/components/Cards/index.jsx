import { useEffect, useContext, useState } from 'react';

import { HistoryContext } from '../../../../context/historyContext';
import styles from './Cards.module.scss';
import { ChatBot } from '../../../../components/ChatBot';
import { useWindowSize } from '../../../../hooks/useWindowSize';
import { Video } from '../../../../components/MKPlayer';
import { AuthContext } from '../../../../context/authContext';
import { useDispatch, useSelector } from 'react-redux';
import { setIsChatOpen } from '../../../../slices';
import { DemosContext } from '../../../../context/demosContext';
import { API } from '../../../../services';
import { CopyButton } from '../../../../assets/icons/copyButton';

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

const Cards = (props) => {
  // console.log(props,"prps")
  const { trackDemoDW, trackDemo, trackPOC, trackPOCVW } =
    useContext(AuthContext);
  const { setState } = useContext(HistoryContext);
  const dispatch = useDispatch();
  const [selectedCard, setSelectedCard] = useState(null);
  const { isChatOpen } = useSelector((state) => state.demo);
  const { messages, setMessages } = useContext(DemosContext);
  const { selectedMenuItem } = useSelector((state) => state.nav);
  const { width } = useWindowSize();
  const [copiedCard, setCopiedCard] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [clicked, setClicked] = useState(false);
  // const [messages, setMessages] = useState(initialMessages);
  const copyToClipboard = (demoId, link) => {
    const shortLink = API.replace('/api', '') + link;
    navigator.clipboard
      .writeText(shortLink)
      .then(() => {
        setCopiedCard(demoId);
        setTimeout(() => setCopiedCard(null), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy the text: ', err);
      });
  };
  const handleClick = (demo) => {
    copyToClipboard(demo.ids, demo?.shortLink);
    setClicked(true);
  };

  useEffect(() => {
    if (clicked) {
      const timer = setTimeout(() => {
        setClicked(false);
      }, 3000); // 3 seconds

      return () => clearTimeout(timer); // Cleanup the timer when the component unmounts or updates
    }
  }, [clicked]);

  function createCardStructure(cards, columnCount) {
    // console.log(cards,"cards",cards.length)
    // create an empty array for each column
    const columns = Array.from({ length: columnCount }, () => []);
    let columnIndex = 0;
    for (let i = 0; i < cards.length; i++) {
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
                    {!demo?.hideVideo && demo?.previewVideo ? (
                      <>
                        <Video
                          hidden={false}
                          id={demo?.id}
                          src={demo.previewVideo}
                          hoveredCard={hoveredCard}
                          autoPlay={true}
                        />
                      </>
                    ) : demo?.mediaLink ? (
                      <img src={demo.mediaLink} alt={demo?.title} />
                    ) : (
                      <></>
                    )}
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
                        <p className={styles.title}>{demo?.title}</p>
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
                        <div className={styles.readMoreClickCopy}>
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
                          {demo?.shortLink && (
                            <button
                              style={
                                copiedCard === demo.ids
                                  ? {
                                      backgroundColor: clicked
                                        ? '#013164'
                                        : 'white',
                                      border: '1px solid #013164',
                                      color: clicked ? 'white' : '#013164',
                                    }
                                  : {
                                      backgroundColor: 'white',
                                      border: '1px solid #013164',
                                      color: '#013164',
                                    }
                              }
                              className={styles.copyButton}
                              onClick={() => handleClick(demo)}
                            >
                              {copiedCard === demo.ids ? (
                                'Link Copied!'
                              ) : (
                                <CopyButton />
                              )}
                            </button>
                          )}
                        </div>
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
                                      demo?.title?.toLowerCase().includes('poc')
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
                {/* Chatbot removed - using global chatbot from Megamap component instead */}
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

  // Calculate column count based on chatbot state and screen width
  const getColumnCount = () => {
    if (isChatOpen) {
      return 3; // Show 3 columns when chatbot is open
    }
    return width > 1550 ? 5 : 4; // Show 5 columns on large screens, 4 on smaller screens
  };

  return (
    <div className={styles['container']}>
      <div 
        className={styles['carousel-wrapper']}
        style={isChatOpen ? { paddingRight: '424px' } : {}}
      >
        <div className={styles.gridContainer}>
          {createCardStructure(
            props?.data.map((d, ids) => ({ ...d, ids })),
            getColumnCount()
          )}
        </div>
      </div>
    </div>
  );
};

export default Cards;
