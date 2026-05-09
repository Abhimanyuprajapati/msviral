import { useContext, useEffect, useState, useRef } from 'react';
import { Chat } from '@progress/kendo-react-conversational-ui';
import { DemosContext } from '../../context/demosContext';
import styles from './styles.module.scss';
import { useMic } from '../../hooks/useMic';
import MicIcon from '../../assets/icons/mic.svg';
import SVG from 'react-inlinesvg';
import closeIcon from '../../assets/icons/close-chat-icon.svg';
import { AUTHORS } from '../../slices/demo';
import { useDispatch, useSelector } from 'react-redux';
import { setAnswer, setIsChatOpen } from '../../slices';

const { QUESTIONS_FOR_DEMOS } = window.config;

export const ChatBot = ({ messages, setMessages, questions, selectedMenu }) => {
  const {
    searchDemosViaOpenAI,
    searchVideosOpenAI,
    searchShortsOpenAI,
    hardCoded,
  } = useContext(DemosContext);
  const { answer, filteredDemosLoading, filteredShortsLoading } = useSelector(
    (state) => state.demo
  );
  const dispatch = useDispatch();

  const [text] = useState('');
  const [isPressed, setIsPressed] = useState(false);
  const timerRef = useRef(null);

  const onTextSend = (text) => {
    addNewMessage(undefined, text);
  };

  const [sttFromMic] = useMic(text, onTextSend);

  const handleMouseDown = () => {
    setIsPressed(true);
    timerRef.current = setTimeout(() => {
      sttFromMic();
      // Perform the desired action when the button is held down
    }, 1000); // Adjust the duration as needed
  };

  const handleMouseUp = () => {
    clearTimeout(timerRef.current);
    setIsPressed(false);
  };

  const [actions, setActions] = useState(
    questions?.map((q) => ({ type: 'reply', value: q }))
  );

  const customMessage = (props) => {
    return (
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
  };

  const addNewMessage = async (e, text) => {
    e?.message?.text?.trim() !== QUESTIONS_FOR_DEMOS[0] &&
      (selectedMenu === 'shorts'
        ? searchShortsOpenAI(text ?? e?.message?.text?.trim())
        : selectedMenu === 'tv'
        ? searchVideosOpenAI(text ?? e?.message?.text?.trim())
        : searchDemosViaOpenAI(text ?? e?.message?.text?.trim()));

    const userMessage = {
      author: AUTHORS[1],
      text: text ?? e?.message.text?.trim(),
    };
    const filteredSuggestedActions = actions.filter(
      (item) => item.value !== e?.message.text
    );

    setActions(filteredSuggestedActions);
    setMessages((old) => [...old, userMessage]);

    if (e?.message?.text?.trim() === QUESTIONS_FOR_DEMOS[0]) {
      setMessages((old) => {
        const newArray = [
          ...old,
          {
            author: AUTHORS[0],
            text: 'Yes, you can. To create your own configurable dream demo <a style="color: #007baa;" target="_blank" href="https://app-configurable-fabric-dream-demo.azurewebsites.net">click here</a>.',
            suggestedActions: filteredSuggestedActions,
          },
        ];
        return newArray;
      });
    } else {
      if (answer)
        setMessages((old) => {
          const newArray = [
            ...old,
            {
              author: AUTHORS[0],
              text: answer,
            },
          ];
          return newArray;
        });
    }
  };

  const MessageTemplate = (props) => {
    return (
      props.item.text && (
        <div className="k-chat-bubble" key={props.item?.id}>
          <div
            dangerouslySetInnerHTML={{
              __html: props.item.text,
            }}
          />
        </div>
      )
    );
  };

  useEffect(() => {
    if (selectedMenu !== 'shorts' && !filteredDemosLoading && answer) {
      setMessages((old) => {
        const newArray = [
          ...old,
          {
            author: AUTHORS[0],
            text: answer,
            suggestedActions: actions,
          },
        ];
        dispatch(setAnswer(''));
        return newArray;
      });
    }
    if (selectedMenu === 'shorts' && !filteredShortsLoading && answer) {
      setMessages((old) => {
        const newArray = [
          ...old,
          {
            author: AUTHORS[0],
            text: answer,
            suggestedActions: actions,
          },
        ];
        dispatch(setAnswer(''));
        return newArray;
      });
    }
  }, [filteredDemosLoading, filteredShortsLoading]);

  return (
    <div className={styles.chatBot}>
      <div className={styles.chatHeader}>
        <div className={styles.headerTitle}>
          <h5>
            <strong>DREAM Demo Copilot Preview</strong>
          </h5>
          <span>Powered by Azure OpenAI Service</span>
        </div>
        <div
          className={styles.closeIcon}
          onClick={() => dispatch(setIsChatOpen(false))}
        >
          <SVG src={closeIcon} />
        </div>
      </div>
      <Chat
        user={AUTHORS[1]}
        messageTemplate={MessageTemplate}
        messages={messages}
        placeholder="Search demo..."
        onMessageSend={addNewMessage}
        messageBox={customMessage}
      />
    </div>
  );
};
