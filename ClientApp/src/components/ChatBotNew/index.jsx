import { useState, useEffect, useRef } from "react";
import { Chat } from "@progress/kendo-react-conversational-ui";
import axios from "axios";
import styles from "./styles.module.scss";
import { useHistory } from "react-router-dom";
import {
  Camera28Filled,
  FullScreenMaximize20Filled,
  FullScreenMinimize20Filled,
  ArrowDownload20Filled,
  ArrowCounterclockwise20Filled,
} from "@fluentui/react-icons";
import { useDispatch, useSelector } from "react-redux";
import { setWizardAnswer } from "../../slices/demo";
import { setSelectedMenuItem } from "../../slices";
// import BotAvatar from "../../assets/images/chat_bot.png";

const SUGGESTED_ACTIONS = [
  {
    type: "reply",
    value:
      "How can Fabric IQ, Foundry IQ, and Work IQ support business and tech envisioning?",
  },
  {
    type: "reply",
    value:
      "What is the winning architecture using Microsoft Fabric to support real‑time, global time‑series operations?",
  },
  {
    type: "reply",
    value:
      " What is the winning architecture that combines Microsoft Fabric, Foundry, and SAP RISE for enterprise‑scale workloads?",
  },
  {
    type: "reply",
    value:
      "What is the winning AI‑powered architecture for large‑scale consumer goods / dealer‑driven data scenarios?",
  },

  {
    type: "reply",
    value:
      "How can Microsoft Fabric, AI, and Snowflake be integrated into a unified architecture?",
  },
];

const AUTHORS = [
  { id: "user", name: "You" },
  { id: "bot", name: "Cora" },
];

const INITIAL_MESSAGE = [
  {
    author: AUTHORS[1],
    text: "How may I assist you today?",
    suggestedActions: SUGGESTED_ACTIONS,
  },
];

const COPILOT_API =
  "https://func-whiteboard-agent-api.azurewebsites.net/api/whiteboard_api";
// "https://func-whiteboard-demo-api.azurewebsites.net/api/whiteboard_api";
const BLOB_API =
  "https://func-whiteboard-demo-api.azurewebsites.net/api/add_imagevideo_blob";

export const ChatBotNew = ({ className, onClose }) => {
  const { wizardAnswer } = useSelector((state) => state?.demo || {});
  const dispatch = useDispatch();
  const [messages, setMessages] = useState(INITIAL_MESSAGE);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [suggestedQuestions, setSuggestedQuestions] = useState([]);
  const [isMaximized, setIsMaximized] = useState(false);
  const [zipFileUrl, setZipFileUrl] = useState(null); // New state for zip file URL
  const [showDownloadButton, setShowDownloadButton] = useState(false); // New state for download button visibility
  const [isDownloading, setIsDownloading] = useState(false); // New state for download loading indicator
  const chatRef = useRef(null);
  const history = useHistory();
  const fileInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const [pendingFile, setPendingFile] = useState(null);
  const pendingFileRef = useRef(null);
  const messagesRef = useRef(messages);
  const ring1Ref = useRef(null); // Ref for first ring
  const ring2Ref = useRef(null); // Ref for second ring
  //   const [isMuted, setIsMuted] = useState(true);

  const handleFileChange = (event, type) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;

    // Validate file type
    if (type === "image" && !file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    if (type === "video" && !file.type.startsWith("video/")) {
      alert("Please upload a valid video file.");
      return;
    }

    // Instead of auto-sending the uploaded file, store it as a pending file
    // and show a preview above the input box. The file will be sent when
    // the user clicks the send button (so the image appears first and the
    // typed text appears below it).
    try {
      const fileUrl = URL.createObjectURL(file);
      setPendingFile({ file, url: fileUrl, type, name: file.name });
    } catch (err) {
      // console.error("Error creating file preview URL", err);
      // alert("Unable to preview the selected file.");
    }
  };

  // Function to handle file downloads
  const handleDownload = async (fileUrl) => {
    setIsDownloading(true); // Set loading state

    // Stop the blinking animation when download starts
    if (ring1Ref.current && ring2Ref.current) {
      ring1Ref.current.classList.remove(styles.blink);
      ring2Ref.current.classList.remove(styles.blink);
      // Directly stop the animation by setting style
      ring1Ref.current.style.animation = "none";
      ring2Ref.current.style.animation = "none";
    }
    // Clear any pending blink timeouts
    if (window.downloadButtonTimeout) {
      clearTimeout(window.downloadButtonTimeout);
      window.downloadButtonTimeout = null;
    }

    try {
      // Fetch the file
      const response = await fetch(fileUrl);
      const blob = await response.blob();

      // Create blob URL
      const blobUrl = window.URL.createObjectURL(blob);

      // Create temporary anchor element
      const anchor = document.createElement("a");
      anchor.href = blobUrl;
      anchor.download = fileUrl.split("/").pop() || "file.zip";

      // Trigger download
      document.body.appendChild(anchor);
      anchor.click();

      // Cleanup
      document.body.removeChild(anchor);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      // console.error("Download failed:", error);
      // Simple fallback
      const anchor = document.createElement("a");
      anchor.href = fileUrl;
      anchor.download = "";
      anchor.click();
    } finally {
      setIsDownloading(false); // Reset loading state
    }
  };

  // Function to process response formatting
  const processResponseFormatting = (text) => {
    let formattedText = text;

    // Normalize phrasing: remove 'titled' and simplify AI phrasing
    formattedText = formattedText.replace(
      /The demo titled\s*"(.*?)"\s*,?/i,
      'The demo "$1"',
    );
    formattedText = formattedText.replace(
      /includes the use of AI through/gi,
      "uses",
    );
    formattedText = formattedText.replace(/\bto enable\b/gi, "to");

    // Improve formatting for structured content with bullet points
    // Convert markdown-style bullet points to HTML list items
    formattedText = formattedText.replace(/^(\s*)\*\s*(.+)$/gm, "$1• $2");

    // Convert hyphen bullet points to proper bullet points
    formattedText = formattedText.replace(/^(\s*)-\s*(.+)$/gm, "$1• $2");

    // Handle numbered lists
    formattedText = formattedText.replace(
      /^(\s*)(\d+)\.\s*(.+)$/gm,
      "$1$2. $3",
    );

    // Convert multiple hyphens used as separators to proper HTML hr
    formattedText = formattedText.replace(/^\s*[-]{3,}\s*$/gm, "<hr/>");

    // Handle bold text formatting
    formattedText = formattedText.replace(
      /\*\*(.*?)\*\*/g,
      "<strong>$1</strong>",
    );
    formattedText = formattedText.replace(/__(.*?)__/g, "<strong>$1</strong>");

    // Handle italic text formatting
    formattedText = formattedText.replace(/\*(.*?)\*/g, "<em>$1</em>");
    formattedText = formattedText.replace(/_(.*?)_/g, "<em>$1</em>");

    // collapse multiple spaces but preserve single spaces
    formattedText = formattedText.replace(/[ \t]{2,}/g, " ");

    // convert newlines to <br/> for HTML rendering in the bubble
    formattedText = formattedText.replace(/\r?\n/g, "<br/>");

    // ensure sentence ends with punctuation
    if (!/[.?!]$/.test(formattedText)) formattedText = formattedText + ".";

    return formattedText;
  };

  const onMessageSend = async (e, text) => {
    // console.log("this is e ============> ",e?.message?.text);

    const messageText = e?.message?.text?.trim();

    // If no text and no pending file, don't send
    if (!messageText && !pendingFile) return;

    // Store the pending file info before clearing it
    let fileForMessage = null;
    if (pendingFile) {
      fileForMessage = { ...pendingFile };
      // Clear the pending file from state
      setPendingFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      if (videoInputRef.current) videoInputRef.current.value = "";
    }

    // Create a single user message that can contain both text and media
    const userMessage = {
      author: AUTHORS[0],
      text:
        messageText ||
        (fileForMessage
          ? `Uploaded a ${fileForMessage.type}: ${fileForMessage.name}`
          : ""),
      timestamp: new Date(),
    };

    // Add media properties if file exists
    if (fileForMessage) {
      userMessage[fileForMessage.type] = fileForMessage.url;
      userMessage.fileName = fileForMessage.name;
    }

    // Add user message and bot typing indicator
    setMessages((old) => [
      ...old,
      userMessage,
      { author: AUTHORS[1], typing: true },
    ]);

    // If there's a file, upload it to blob storage first
    let blobUrl = null;
    if (fileForMessage) {
      try {
        const formData = new FormData();
        formData.append("file", fileForMessage.file);

        const blobResponse = await axios.post(BLOB_API, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        // Extract the blob URL from the response
        blobUrl = blobResponse.data?.blob_url || blobResponse.data;
      } catch (err) {
        // console.error("Blob upload failed:", err);
      }
    }
    history.replace("/home");
    dispatch(
      setSelectedMenuItem({
        key: "map",
        keyPath: ["map", "dream-demos"],
      }),
    );

    let payload;
    if (blobUrl) {
      // If we have a blob URL, use the updated payload structure
      payload = {
        query: messageText || `Explain this ${fileForMessage.type}`,
        history: conversationHistory,
        image_url: blobUrl,
      };
    } else {
      // Fallback to original payload structure
      payload = {
        query: fileForMessage
          ? `User uploaded a ${fileForMessage.type} file: ${
              fileForMessage.name
            }\n${messageText || ""}`.trim()
          : messageText,
        history: conversationHistory,
      };
    }

    axios
      .post(COPILOT_API, payload)
      .then(({ data }) => {
        // console.log("data ========>>>>>", data);
        // Extract response fields (handle both snake_case and camelCase)
        // const responseText = data?.response ?? "I'm sorry, I don't have an answer for that.";
        // // console.log("responseText", responseText)
        // const demoLink = data?.["demo link"] ?? null;
        // const suggestedQuestion = data?.["suggested question"] ??  null;

        const responseText =
          data?.response ?? "I'm sorry, I don't have an answer for that.";
        const demoLink = data?.["demo link"] ?? data?.demoLink ?? null;
        const suggestedQuestion =
          data?.["suggested question"] ?? data?.suggestedQuestion ?? null;

        let redirectLink = null;
        // if (demoLink) {
        //   try {
        //     redirectLink = new URL(demoLink.trim()).pathname.substring(1);
        //   } catch (e) {
        //     redirectLink = demoLink.trim();
        //   }
        // }

        if (demoLink) {
          try {
            // Trim and clean the URL properly
            const cleanUrl = demoLink.trim();
            const urlObj = new URL(cleanUrl);
            const newPath = urlObj.pathname.substring(1); // Remove leading '/'

            // Get current path (handle hash-based routing if needed)
            const currentPath = window.location.hash
              ? window.location.hash.replace("#", "")
              : window.location.pathname.substring(1);

            // Only redirect if paths are different
            if (
              newPath &&
              currentPath !== newPath &&
              !currentPath.includes(newPath.split("/")[0])
            ) {
              history.replace(`/${newPath}`);
            }
          } catch (e) {
            // console.warn("Could not parse demoLink URL:", demoLink, e);
            // Fallback: only redirect if it looks like a relative path
            const cleanLink = demoLink.trim();
            if (cleanLink.startsWith("/") || cleanLink.startsWith("landing")) {
              const currentPath = window.location.pathname;
              if (!currentPath.includes(cleanLink.split("/")[1])) {
                history.replace(
                  cleanLink.startsWith("/") ? cleanLink : `/${cleanLink}`,
                );
              }
            }
          }
        }

        // console.log("after remove the raw link ", redirectLink);
        if (redirectLink) {
          history.replace(redirectLink);
        }

        // Format the response text
        const formattedText = processResponseFormatting(responseText);

        // Build suggested actions array for Kendo Chat
        const botSuggestedActions = [];

        // Add demo link as a suggested action if present
        // if (demoLink) {
        //   botSuggestedActions.push({
        //     type: "reply", // or use "postback" if you want to handle it differently
        //     value: `Show me the demo: ${demoLink.trim()}`,
        //     // Optional: add a title for better UX
        //     title: "🔗 View Reference Architecture",
        //   });
        // }

        // Add suggested question if present
        if (suggestedQuestion) {
          botSuggestedActions.push({
            type: "reply",
            value: suggestedQuestion,
          });
        }

        // Create the bot message object
        const botMessage = {
          author: AUTHORS[1],
          text: formattedText,
          timestamp: new Date(),
          demoLink: demoLink?.trim(),
          suggestedActions:
            botSuggestedActions.length > 0 ? botSuggestedActions : undefined,
        };

        // Update messages: remove typing indicator, add bot response
        setMessages((old) => {
          const withoutTyping = old.filter((m) => !m.typing);
          return [...withoutTyping, botMessage];
        });

        // Update conversation history for context in next turns
        setConversationHistory((prev) => [
          ...prev,
          {
            role: "user",
            content: messageText || `[${fileForMessage?.type} upload]`,
          },
          { role: "assistant", content: responseText },
        ]);
      })
      .catch((err) => {
        // console.error("ChatBotNew API Error:", err);
        setMessages((old) => {
          // Only remove the typing indicator, keep all other messages including images
          return old.map((m) => {
            if (m.typing) {
              return {
                author: AUTHORS[1],
                text: "Oops! Something went wrong. Please try again.",
                timestamp: new Date(),
              };
            }
            return m;
          });
        });
      });
  };

  const MessageTemplate = (props) => {
    const item = props.item || {};
    const isBot = item.author?.id === "bot";

    // Handle download link messages
    if (item.isDownloadLink) {
      return (
        <div
          className={`${styles.messageRow} ${styles.messageLeft}`}
          key={item?.id}
        >
          <div className={styles.avatar}>
            <img
              src={`https://sttechexperiencesassets.blob.core.windows.net/whiteboard/cora_ai.png`}
              alt="agent"
            />
          </div>
          <div className={styles.bubble}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                // Use the same download functionality as the button
                handleDownload(item.zipFileUrl);
              }}
              className={styles.downloadLink}
            >
              {isDownloading ? "Downloading..." : item.text}
            </a>
          </div>
        </div>
      );
    }

    // Handle messages with both text and media (combined message)
    const hasMedia = item.image || item.video;
    const hasText = item.text && !item.typing;

    return (
      (hasMedia || hasText) && (
        <div
          className={`${styles.messageRow} ${
            isBot ? styles.messageLeft : styles.messageRight
          }`}
          key={item?.id}
        >
          {isBot && (
            <div className={styles.avatar}>
              <img
                src={`https://sttechexperiencesassets.blob.core.windows.net/whiteboard/cora_ai.png`}
                alt="agent"
              />
            </div>
          )}

          <div className={isBot ? styles.bubble : styles.bubbleUser}>
            {/* Show media first if present */}
            {item.image && (
              <div style={{ marginBottom: hasText ? "8px" : "0" }}>
                <img
                  src={item.image}
                  alt={item.fileName || "Uploaded image"}
                  style={{
                    maxWidth: "200px",
                    maxHeight: "200px",
                    borderRadius: "4px",
                    display: "block",
                  }}
                />
                {/* {item.fileName && (
                  <p
                    style={{
                      fontSize: "12px",
                      margin: "4px 0 0 0",
                      color: "#666",
                    }}
                  >
                    {item.fileName}
                  </p>
                )} */}
              </div>
            )}
            {item.video && (
              <div style={{ marginBottom: hasText ? "8px" : "0" }}>
                <video
                  src={item.video}
                  controls
                  style={{
                    maxWidth: "200px",
                    maxHeight: "200px",
                    borderRadius: "4px",
                    display: "block",
                  }}
                />
                {item.fileName && (
                  <p
                    style={{
                      fontSize: "12px",
                      margin: "4px 0 0 0",
                      color: "#666",
                    }}
                  >
                    {item.fileName}
                  </p>
                )}
              </div>
            )}

            {/* Show text below media if present */}
            {hasText && <div dangerouslySetInnerHTML={{ __html: item.text }} />}
          </div>

          {!isBot && (
            <div className={styles.avatar} aria-hidden>
              <div className={styles.userAvatar}>
                <img
                  src={`https://sttechexperiencesassets.blob.core.windows.net/whiteboard/User_Icon.png`}
                />
              </div>
            </div>
          )}
        </div>
      )
    );
  };

  const customMessage = (props) => {
    return (
      <>
        {/* Pending file preview: shows above the input until user sends or cancels */}
        {pendingFile && (
          <div
            className={styles.pendingPreview}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              position: "fixed",
              bottom: isMaximized ? "50px" : "72px",
              right: isMaximized ? "2%" : "370px",
              left: isMaximized && "0.5%",
              zIndex: 99999,
            }}
          >
            <div style={{ position: "relative", width: 50, height: 50 }}>
              {pendingFile.type === "image" ? (
                <img
                  src={pendingFile.url}
                  alt="preview"
                  style={{
                    width: 50,
                    height: 50,
                    objectFit: "cover",
                    borderRadius: 4,
                  }}
                />
              ) : (
                <video
                  src={pendingFile.url}
                  style={{
                    width: 50,
                    height: 50,
                    objectFit: "cover",
                    borderRadius: 4,
                  }}
                  muted
                />
              )}
              <button
                onClick={() => {
                  // revoke object URL and clear pending
                  if (pendingFile?.url) {
                    try {
                      URL.revokeObjectURL(pendingFile.url);
                    } catch (e) {
                      // console.error("Error revoking object URL", e);
                    }
                  }
                  setPendingFile(null);
                  // clear the file input value so same file can be re-selected
                  if (fileInputRef.current) fileInputRef.current.value = "";
                  if (videoInputRef.current) videoInputRef.current.value = "";
                }}
                className={styles.pendingClose}
                title="Remove"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {props.messageInput}
        {props.sendButton}
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept="image/*"
          onChange={(e) => handleFileChange(e, "image")}
        />
        <input
          type="file"
          ref={videoInputRef}
          style={{ display: "none" }}
          accept="video/*"
          onChange={(e) => handleFileChange(e, "video")}
        />
        <button
          className={`${styles.iconButton} ${styles.uploadButton}`}
          title="Upload Image"
          onClick={() => fileInputRef.current?.click()}
        >
          <Camera28Filled />
        </button>
      </>
    );
  };

  // reset handler
  const handleReset = () => {
    if (pendingFile?.url) {
      try {
        URL.revokeObjectURL(pendingFile.url);
      } catch (e) {}
    }

    if (fileInputRef.current) fileInputRef.current.value = "";
    if (videoInputRef.current) videoInputRef.current.value = "";

    setPendingFile(null);
    setMessages(INITIAL_MESSAGE);
    setConversationHistory([]);
    setZipFileUrl(null);
    setShowDownloadButton(false);

    if (ring1Ref.current && ring2Ref.current) {
      ring1Ref.current.classList.remove(styles.blink);
      ring2Ref.current.classList.remove(styles.blink);
      ring1Ref.current.style.animation = "none";
      ring2Ref.current.style.animation = "none";
    }
    if (window.downloadButtonTimeout) {
      clearTimeout(window.downloadButtonTimeout);
      window.downloadButtonTimeout = null;
    }
  };

  useEffect(() => {
    // scroll or focus behavior can be added here
  }, [messages]);

  // Keep refs in sync so the cleanup can access the latest values on unmount
  useEffect(() => {
    pendingFileRef.current = pendingFile;
  }, [pendingFile]);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Cleanup object URLs only on component unmount to prevent memory leaks.
  // Do NOT revoke the pending file URL when pendingFile changes because the
  // same object URL may be attached to a message which must remain visible.
  useEffect(() => {
    return () => {
      // Revoke any pending preview URL that still exists at unmount
      const pf = pendingFileRef.current;
      if (pf?.url) {
        try {
          URL.revokeObjectURL(pf.url);
        } catch (err) {
          // console.error("Error revoking pending file URL on unmount", err);
        }
      }

      // Revoke any message blob URLs (images/videos) to free resources on unmount
      try {
        const msgs = messagesRef.current || [];
        msgs.forEach((msg) => {
          if (
            msg.image &&
            typeof msg.image === "string" &&
            msg.image.startsWith("blob:")
          ) {
            try {
              URL.revokeObjectURL(msg.image);
            } catch (e) {
              // ignore
            }
          }
          if (
            msg.video &&
            typeof msg.video === "string" &&
            msg.video.startsWith("blob:")
          ) {
            try {
              URL.revokeObjectURL(msg.video);
            } catch (e) {
              // ignore
            }
          }
        });
      } catch (err) {
        // ignore
      }
    };
  }, []);

  // Add this useEffect after your existing useEffects in ChatBotNew

  useEffect(() => {
    if (wizardAnswer && wizardAnswer.trim()) {
      const syntheticEvent = {
        message: {
          text: wizardAnswer.trim(),
        },
      };
      onMessageSend(syntheticEvent, wizardAnswer.trim());
      dispatch(setWizardAnswer(null));
    }
  }, [wizardAnswer]);

  return (
    <div
      className={`${styles.chatWrapper} ${className || ""} ${
        isMaximized ? styles.maximized : ""
      }`}
    >
      <div className={styles.header}>
        <div>
          <div className={styles.title}>Cora</div>
          <div className={styles.subtitle}>DREAM Whiteboards Copilot</div>
        </div>
        <div className={styles.headerButtons}>
          <button
            className={styles.iconButton}
            title="Reset Conversation"
            onClick={handleReset}
          >
            <ArrowCounterclockwise20Filled />
          </button>

          <button
            className={styles.iconButton}
            title={isMaximized ? "Minimize" : "Maximize"}
            onClick={() => setIsMaximized(!isMaximized)}
          >
            {isMaximized ? (
              <FullScreenMinimize20Filled />
            ) : (
              <FullScreenMaximize20Filled />
            )}
          </button>
          <button
            className={styles.iconButton}
            title="Close"
            onClick={() => onClose && onClose()}
          >
            ✕
          </button>
        </div>
      </div>
      <Chat
        user={AUTHORS[0]}
        messages={messages}
        onMessageSend={onMessageSend}
        messageTemplate={MessageTemplate}
        placeholder="Type a message..."
        ref={chatRef}
        messageBox={customMessage}
      />
    </div>
  );
};

export default ChatBotNew;
