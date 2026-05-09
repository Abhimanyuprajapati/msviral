import React, { useEffect, useContext } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { Video } from '../../components/MKPlayer';
import { BreadCrumb } from '../Megamap/components/BreadCrumb';
import { ChatBot } from '../../components/ChatBot';
import { DemosContext } from '../../context/demosContext';
import { useDispatch, useSelector } from 'react-redux';
import { setIsChatOpen } from '../../slices';
import ChatIcon from '../../assets/images/chat_bot.png';
import styles from './styles.module.scss';

const { QUESTIONS_FOR_DEMOS } = window.config;

const VideoPlayer = () => {
  const history = useHistory();
  const location = useLocation();
  const dispatch = useDispatch();
  const { messages, setMessages } = useContext(DemosContext);
  const { isChatOpen } = useSelector((state) => state.demo || {});
  
  // Get video URL and label from query params or state
  const searchParams = new URLSearchParams(location.search);
  const videoUrl = searchParams.get('url') || location.state?.url;
  const videoLabel = searchParams.get('label') || location.state?.label || 'Video';
  
  // Ensure chatbot is open by default
  useEffect(() => {
    if (!isChatOpen) {
      dispatch(setIsChatOpen(true));
    }
  }, [isChatOpen, dispatch]);
  
  useEffect(() => {
    // If no video URL, redirect back
    if (!videoUrl) {
      history.push('/home');
    }
  }, [videoUrl, history]);

  if (!videoUrl) {
    return null;
  }

  // Generate a unique ID from the URL (sanitize for use as DOM ID)
  const videoId = videoUrl
    .split('/')
    .pop()
    ?.replace(/[^a-zA-Z0-9]/g, '-')
    .substring(0, 50) || 'video-player';

  return (
    <div className={styles.videoPlayerPage}>
      <BreadCrumb />
      {/* Chatbot for video player page */}
      {isChatOpen && (
        <div
          className={styles.chatbotWrapper}
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '24px',
            top: 'auto',
            width: '400px',
            zIndex: 99999,
          }}
        >
          <ChatBot
            messages={messages}
            setMessages={setMessages}
            selectedMenu={null}
            questions={QUESTIONS_FOR_DEMOS}
          />
        </div>
      )}
      {/* Chatbot icon button when chatbot is closed */}
      {!isChatOpen && (
        <div
          title="DREAM Demo Copilot"
          className={styles.chatbotIcon}
          onClick={() => dispatch(setIsChatOpen(true))}
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '24px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: '#0078d4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 99999,
          }}
        >
          <img src={ChatIcon} alt="chat_bot_icon" style={{ width: '30px', height: '30px' }} />
        </div>
      )}
      <div className={`${styles.container} ${isChatOpen ? styles.withChatbot : ''}`}>
        <div className={styles.header}>
          <h1 className={styles.title}>{videoLabel}</h1>
          <button
            className={styles.closeButton}
            onClick={() => history.goBack()}
            aria-label="Close"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className={styles.videoContainer}>
          <Video
            id={videoId}
            src={videoUrl}
            autoPlay={true}
            height="calc(100vh - 200px)"
          />
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;

