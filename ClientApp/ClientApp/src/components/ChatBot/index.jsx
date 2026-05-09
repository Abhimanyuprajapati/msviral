import { useContext, useEffect, useState, useRef } from "react";
import { Chat } from "@progress/kendo-react-conversational-ui";
import { DemosContext } from "../../context/demosContext";
import styles from "./styles.module.scss";
import { useMic } from "../../hooks/useMic";
import MicIcon from "../../assets/icons/mic.svg";
import SVG from "react-inlinesvg";
import closeIcon from "../../assets/icons/close-chat-icon.svg";
import { AUTHORS } from "../../slices/demo";
import { useDispatch, useSelector } from "react-redux";
import {
  setAnswer,
  setAnswerMessages,
  setSuggestedQuestion,
  setSellerResponse,
  setAgentResponse,
  setNextAgent,
  setIsChatOpen,
  setBicepTemplateUrl,
  setResponseVideoAsset,
} from "../../slices";
import { setSelectedMenuItem } from "../../slices/nav";
import { useHistory, useLocation } from "react-router-dom";

// Import agent animation videos
import firstAnimatingVideo from "../../assets/gifs/1st_Animating.mp4";
import secondAnimatingVideo from "../../assets/gifs/2nd_Animating.mp4";
import thirdAnimatingVideo from "../../assets/gifs/3rd_Animating.mp4";
import fourthAnimatingVideo from "../../assets/gifs/4th_Animating.mp4";
import fifthAnimatingVideo from "../../assets/gifs/5th_Animating.mp4";
import allAnimatingVideo from "../../assets/gifs/All_Animating.mp4";

// Agent video mapping based on agent_used value
const AGENT_VIDEO_MAP = {
  megamapchatbot_prod_agent: firstAnimatingVideo,
  whiteboard_api_agent: secondAnimatingVideo,
  labcopilot_agent: thirdAnimatingVideo,
  poc_accelerator_agent: fourthAnimatingVideo,
  dataandairesources_agent: fifthAnimatingVideo,
};

const getAgentVideoUrl = (agentUsed) => {
  if (!agentUsed || typeof agentUsed !== "string") return allAnimatingVideo;
  //  Strip timestamp suffix before lookup
  const cleanKey = agentUsed.split("__")[0].toLowerCase().trim();
  return AGENT_VIDEO_MAP[cleanKey] || allAnimatingVideo;
};

const formatAgentConnection = (agentUsed) => {
  // Remove timestamp suffix if present
  // const cleanAgent = agentUsed?.split('__')[0]?.toLowerCase()?.trim();
  const cleanAgent = (agentUsed || "").split("__")[0].toLowerCase().trim();

  const mappings = {
    megamapchatbot_prod_agent: "Connecting to Demo Agent…",
    whiteboard_api_agent: "Connecting to Whiteboard Agent…",
    poc_accelerator_agent: "Connecting to AI Powered Solution Agent…",
    dataandairesources_agent: "Connecting to CAIP TV Agent…",
    labcopilot_agent: "Connecting to hands-on lab Agent…",
  };

  return mappings[cleanAgent] || `Connecting to ${cleanAgent}…`;
};

export const ChatBot = ({ messages, setMessages, questions, selectedMenu }) => {
  const { searchViaOrchestrator } = useContext(DemosContext);
  const {
    answer,
    answerMessages,
    suggestedQuestion,
    agentResponse,
    filteredDemosLoading,
    filteredShortsLoading,
    count,
  } = useSelector((state) => state.demo);

  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();

  const [isPressed, setIsPressed] = useState(false);
  const [isGifModalOpen, setIsGifModalOpen] = useState(false);
  const [selectedGifUrl, setSelectedGifUrl] = useState(null);

  const timerRef = useRef(null);
  const processedAnswerRef = useRef(null);
  const chatContainerRef = useRef(null);
  const isProcessingQueueRef = useRef(false);

  const [actions, setActions] = useState(
    questions?.map((q) => ({ type: "reply", value: q })) || [],
  );

  const [sttFromMic] = useMic("", (text) => addNewMessage(undefined, text));

  const handleMouseDown = () => {
    setIsPressed(true);
    timerRef.current = setTimeout(() => sttFromMic(), 500);
  };

  const handleMouseUp = () => {
    clearTimeout(timerRef.current);
    setIsPressed(false);
  };

  const customMessage = (props) => (
    <>
      {props.messageInput}
      {props.sendButton}
      <div
        title="Hold to Speak"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ opacity: !isPressed ? 1 : 0.5, marginTop: 5 }}
      >
        <SVG src={MicIcon} className={styles.mic} />
      </div>
    </>
  );

  const addNewMessage = async (e, text) => {
    const messageText = text ?? e?.message?.text?.trim();

    // console.log("messageText", messageText);
    // const isSellerResponse = sellerResponse && messageText === sellerResponse.label;

    const userMessage = {
      author: AUTHORS[1],
      text: messageText,
      timestamp: new Date(),
    };

    setActions((prev) => prev.filter((item) => item.value !== messageText));
    setMessages((old) => {
      const updated = [...old, userMessage];
      if (agentResponse) dispatch(setNextAgent(null));
      return updated;
    });
    processedAnswerRef.current = null;
    isProcessingQueueRef.current = false;

    searchViaOrchestrator(messageText);
  };

  // Handle link clicks (architecture, video, file manager)
  useEffect(() => {
    const handleLinkClick = (e) => {
      const link = e.target.closest(
        "a[data-architecture-link], a[data-video-link], a[data-file-manager-link]",
      );
      if (!link) return;

      e.preventDefault();
      e.stopPropagation();
      const href = link.getAttribute("href");

      if (href) {
        if (
          href.startsWith("/video-player") ||
          href.startsWith("/file-manager")
        ) {
          history.push(href);
        } else if (
          href.startsWith("/landing/") ||
          href.startsWith("/whiteboard-resources/")
        ) {
          dispatch(setSelectedMenuItem(null));
          history.push(href);
        }
      }
    };

    const chatContainer = document.querySelector(`.${styles.chatBot}`);
    if (chatContainer) {
      chatContainer.addEventListener("click", handleLinkClick);
      return () => chatContainer.removeEventListener("click", handleLinkClick);
    }
  }, [history, dispatch]);

  // Video player component for agent animations
  const LoopingVideoPlayer = ({ src, onClick, className }) => {
    const videoRef = useRef(null);

    useEffect(() => {
      const video = videoRef.current;
      if (video) {
        video.loop = false;
        const playVideo = () => video.play().catch(() => {});
        video.addEventListener("loadeddata", playVideo);
        return () => video.removeEventListener("loadeddata", playVideo);
      }
    }, [src]);

    return (
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        playsInline
        onClick={onClick}
        className={className}
      />
    );
  };

  const MessageTemplate = (props) => {
    if (props.item.typingIndicator) {
      return (
        <div
          className={`k-chat-bubble ${styles.typingIndicator}`}
          key={props.item?.id}
        >
          <div className={styles.typingDots}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      );
    }

    const messageText = props.item.text || "";

    //  Strip timestamp suffix before agent detection
    const cleanMessageText = messageText.split("__")[0]?.toLowerCase()?.trim();

    //  Check against agent map using cleaned text
    const isAgentConnection = Object.keys(AGENT_VIDEO_MAP).some(
      (agent) => cleanMessageText === agent.toLowerCase().trim(),
    );

    if (isAgentConnection) {
      //  Use original messageText for video lookup (it still contains the agent name)
      const videoUrl = getAgentVideoUrl(messageText);
      //  Format display text properly
      const displayText = formatAgentConnection(messageText);

      return (
        <div className="k-chat-bubble" key={props.item?.id}>
          <div dangerouslySetInnerHTML={{ __html: displayText }} />
          <div className={styles.agentConnectionGif}>
            <div className={styles.gifContainer}>
              <LoopingVideoPlayer
                src={videoUrl}
                onClick={() => {
                  setSelectedGifUrl(videoUrl);
                  setIsGifModalOpen(true);
                }}
                className={styles.gifImage}
              />
              <div
                className={styles.zoomIcon}
                onClick={() => {
                  setSelectedGifUrl(videoUrl);
                  setIsGifModalOpen(true);
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 3H5C3.89543 3 3 3.89543 3 5V8M21 8V5C21 3.89543 20.1046 3 19 3H16M16 21H19C20.1046 21 21 20.1046 21 19V16M3 16V19C3 20.1046 3.89543 21 5 21H8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return props.item.text ? (
      <div className="k-chat-bubble" key={props.item?.id}>
        <div dangerouslySetInnerHTML={{ __html: props.item.text }} />
      </div>
    ) : null;
  };

  // Show typing indicator during loading
  const isLoading =
    selectedMenu === "shorts" ? filteredShortsLoading : filteredDemosLoading;
  const hasTypingIndicator = messages.some((msg) => msg.typingIndicator);

  useEffect(() => {
    if (isLoading && !hasTypingIndicator) {
      setMessages((old) => [
        ...old,
        {
          author: AUTHORS[0],
          typingIndicator: true,
          id: "typing-indicator",
          timestamp: new Date(),
        },
      ]);
    } else if (!isLoading && hasTypingIndicator) {
      setMessages((old) => old.filter((msg) => !msg.typingIndicator));
    }
  }, [isLoading, hasTypingIndicator]);

  useEffect(() => {
    if (!answerMessages || answerMessages.length === 0) return;

    isProcessingQueueRef.current = true;
    setMessages((old) => old.filter((msg) => !msg.typingIndicator));

    answerMessages.forEach((messageText, index) => {
      const baseDelay = index * 1000;

      setTimeout(() => {
        setMessages((old) => {
          const withoutTyping = old.filter((msg) => !msg.typingIndicator);
          const finalText = (messageText ?? "").toString().trim(); //  Trim here

          let suggestedActions = [];
          const isLastMessage = index === answerMessages.length - 1;

          if (isLastMessage && suggestedQuestion) {
            suggestedActions = [{ type: "reply", value: suggestedQuestion }];
          }

          return [
            ...withoutTyping,
            {
              author: AUTHORS[0],
              text: finalText,
              suggestedActions,
              timestamp: new Date(),
            },
          ];
        });

        if (index === answerMessages.length - 1) {
          setTimeout(() => {
            dispatch(setAnswerMessages([]));
            dispatch(setAnswer(""));
            isProcessingQueueRef.current = false;
          }, 500);
        }
      }, baseDelay);
    });
  }, [answerMessages, suggestedQuestion, dispatch, history, count]);

  // Fallback: handle legacy answer (when answerMessages is empty)
  useEffect(() => {
    if (answerMessages?.length > 0 || !answer) return;
    if (processedAnswerRef.current === answer) return;

    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.text === answer && lastMessage?.author === AUTHORS[0]) {
      processedAnswerRef.current = answer;
      dispatch(setAnswer(""));
      return;
    }

    if (!isLoading) {
      processedAnswerRef.current = answer;
      setMessages((old) => {
        const withoutTyping = old.filter((msg) => !msg.typingIndicator);
        const lastMsg = withoutTyping[withoutTyping.length - 1];
        if (lastMsg?.text === answer && lastMsg?.author === AUTHORS[0]) {
          dispatch(setAnswer(""));
          return withoutTyping;
        }
        return [
          ...withoutTyping,
          {
            author: AUTHORS[0],
            text: answer,
            suggestedActions: suggestedQuestion
              ? [{ type: "reply", value: suggestedQuestion }]
              : [],
            timestamp: new Date(),
          },
        ];
      });
      dispatch(setAnswer(""));
    }
  }, [
    answer,
    answerMessages,
    suggestedQuestion,
    isLoading,
    messages,
    dispatch,
  ]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (messages.length === 0) return;
    const timeoutId = setTimeout(() => {
      const container = document.querySelector(
        `.${styles.chatBot} .k-message-list-content`,
      );
      if (container) {
        requestAnimationFrame(() => {
          container.scrollTo({
            top: container.scrollHeight,
            behavior: "smooth",
          });
          setTimeout(() => {
            container.scrollTop = container.scrollHeight;
          }, 100);
        });
      }
    }, 100);
    return () => clearTimeout(timeoutId);
  }, [messages]);

  // Reset chatbot
  const handleReset = () => {
    dispatch(setAnswer(""));
    dispatch(setAnswerMessages([]));
    dispatch(setSuggestedQuestion(null));
    dispatch(setSellerResponse(null));
    dispatch(setAgentResponse(null));
    dispatch(setNextAgent(null));
    dispatch(setBicepTemplateUrl(null));
    dispatch(setResponseVideoAsset(null));
    setMessages([
      {
        author: AUTHORS[0],
        text: "Hello, how can I help you?",
        timestamp: new Date(),
      },
    ]);
  };

  // console.log("answerMessages=====", answerMessages);
  //   console.log("suggestedQuestion=====", suggestedQuestion);
  //       console.log("count=====", count);

  return (
    <>
      <div className={styles.chatBotContainer} ref={chatContainerRef}>
        <div className={styles.chatBot}>
          <div className={styles.chatHeader}>
            <div className={styles.headerTitle}>
              <h5>
                <strong>CAIP Tech Experiences Copilot Preview</strong>
              </h5>
              <span>Powered by Azure OpenAI Service</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                className={styles.resetIcon}
                onClick={handleReset}
                title="Reset Chat"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 4V10H7M23 20V14H17M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14L18.36 18.36A9 9 0 0 1 3.51 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                className={styles.closeIcon}
                onClick={() => dispatch(setIsChatOpen(false))}
              >
                <SVG src={closeIcon} />
              </div>
            </div>
          </div>
          <Chat
            user={AUTHORS[1]}
            messageTemplate={MessageTemplate}
            messages={messages}
            placeholder="Type a message..."
            onMessageSend={addNewMessage}
            messageBox={customMessage}
          />
        </div>
      </div>

      {/* Video Modal */}
      {isGifModalOpen && (
        <div
          className={styles.gifModalOverlay}
          onClick={() => setIsGifModalOpen(false)}
        >
          <div
            className={styles.gifModalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.gifModalBody}>
              <div className={styles.gifImageWrapper}>
                <LoopingVideoPlayer
                  src={selectedGifUrl || allAnimatingVideo}
                  onClick={null}
                  className={styles.gifImageWrapper}
                />
                <button
                  className={styles.gifModalClose}
                  onClick={() => setIsGifModalOpen(false)}
                  aria-label="Close"
                >
                  <SVG src={closeIcon} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

