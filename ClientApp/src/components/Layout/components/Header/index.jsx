import styles from "./styles.module.scss";
import { useState, useRef, useEffect } from "react";
import {
  AppBar,
  AppBarSection,
  AppBarSpacer,
} from "@progress/kendo-react-layout";
import { Popup } from "@progress/kendo-react-popup";
import { TextArea } from "@progress/kendo-react-inputs";
import { Upload } from "@progress/kendo-react-upload";
import { Button } from "@progress/kendo-react-buttons";
import { API } from "../../../../services"; // Import the API base URL
import { useDispatch, useSelector } from "react-redux"; // Import useSelector to get user data from Redux store
import {
  Notification,
  NotificationGroup,
} from "@progress/kendo-react-notification";
import { Fade } from "@progress/kendo-react-animation";
import Modal from "../../../../components/Modal";
import { Video } from "../../../../components/MKPlayer";
import { setSelectedMenuItem } from "../../../../slices";
import { useHistory } from "react-router-dom/cjs/react-router-dom";

const Header = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const [showHelpPopup, setShowHelpPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState([]);
  const helpRef = useRef(null);
  const trainingVideosRef = useRef(null);
  const [showTrainingVideosDropdown, setShowTrainingVideosDropdown] =
    useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showTeaserVideoModal, setShowTeaserVideoModal] = useState(false);

  // Get user details from Redux store
  const userDetails = useSelector((state) => state.user.userDetails);

  // Training videos data
  const trainingVideos = [
    {
      id: 1,
      name: "Unify Your Data Platform",
      label: "Unify Your Data Platform Whiteboard training video ",
      url: "https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/8f780b9f-cde4-40dc-aa1f-a2cd9e936349/Unify your Data Platform Whitebo.ism/manifest(format=m3u8-cmaf)",
    }, // Add video URLs here
    {
      id: 2,
      name: "Migrate & Modernize Your Estate",
      label: "Migrate & Modernize Your Estate Whiteboard training video",
      url: "https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/d65a677d-e499-4845-b955-2a86c59df3f2/M & M Whiteboard Architecture de.ism/manifest(format=m3u8-cmaf)",
    },
    {
      id: 3,
      name: "Innovate with Azure AI Apps & Agents",
      label: "Innovate with Azure AI Apps & Agents Whiteboard training video",
      url: "https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/55788188-c8cd-4039-bdc6-9c17333c5f6b/AI & Apps Whiteboard Architectur.ism/manifest(format=m3u8-cmaf)",
    },
  ];

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setShowVideoModal(true);
    setShowTrainingVideosDropdown(false);
  };

  const handleCloseVideoModal = () => {
    setShowVideoModal(false);
    setSelectedVideo(null);
  };

  const handleTeaserVideoClick = () => {
    setShowTeaserVideoModal(true);
  };

  const handleCloseTeaserVideoModal = () => {
    setShowTeaserVideoModal(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        trainingVideosRef.current &&
        !trainingVideosRef.current.contains(event.target) &&
        showTrainingVideosDropdown
      ) {
        // Check if click is not on the popup content
        const popup = document.querySelector('[data-popup="training-videos"]');
        if (popup && !popup.contains(event.target)) {
          setShowTrainingVideosDropdown(false);
        }
      }
    };

    if (showTrainingVideosDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showTrainingVideosDropdown]);

  const handleFileChange = (e) => {
    setFiles(e.newState);
  };

  const handleSubmit = () => {
    // console.log("Message:", message);
    // console.log("Files:", files);
    setShowHelpPopup(false);
  };

  const handleHomeRoute =() => {
    history.replace('/home');
    dispatch(setSelectedMenuItem({
      key: "map",
      keyPath: ["map", "dream-demos"],
    }));
  }

  return (
    <>
      <AppBar className={styles.appBar}>
        {/* <AppBarSpacer style={{ flex: 1 }} /> */}
        <AppBarSection
          style={{ flex: 1, display: "flex", justifyContent: "left" }}
        >
          <img
            src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/CloudAIPlatformWhiteboardExperiencesText.svg"
            alt="Logo"
            onClick={handleHomeRoute}
          />
        </AppBarSection>
        {/* <AppBarSpacer /> */}

        {/* Whiteboard Experiences Site Training Video Button */}
        <div
          onClick={handleTeaserVideoClick}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "8px 16px",
            height: "40px",
            borderRadius: "20px",
            border: "1px solid #006ab0",
            background:
              "linear-gradient(101deg, rgba(255, 255, 255, 0.6) 8.17%, rgba(255, 255, 255, 0.6) 93.15%)",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#ffffff",
              borderRadius: "50%",
              padding: "8px",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ flexShrink: 0 }}
            >
              <circle cx="12" cy="12" r="10" fill="#006ab0" />
              <path d="M10 8L16 12L10 16V8Z" fill="white" />
            </svg>
          </div>
          <p
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: "16px",
              margin: 0,
              color: "#006ab0",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Whiteboard Experiences Site Training Video
          </p>
        </div>

        {/* Training Videos Dropdown */}
        <div
          ref={trainingVideosRef}
          onClick={() =>
            setShowTrainingVideosDropdown(!showTrainingVideosDropdown)
          }
          style={{
            margin: "0 1rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "8px 16px",
            height: "40px",
            borderRadius: "20px",
            border: "1px solid #006ab0",
            background:
              "linear-gradient(101deg, rgba(255, 255, 255, 0.6) 8.17%, rgba(255, 255, 255, 0.6) 93.15%)",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#ffffff",
              borderRadius: "50%",
              padding: "8px",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ flexShrink: 0 }}
            >
              <circle cx="12" cy="12" r="10" fill="#006ab0" />
              <path d="M10 8L16 12L10 16V8Z" fill="white" />
            </svg>
          </div>
          <p
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: "16px",
              margin: 0,
              color: "#006ab0",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Training Videos from Tech Summits
          </p>
        </div>
        {/* Help Icon */}
        <div
          className={styles.help}
          ref={helpRef}
          onClick={() => setShowHelpPopup(!showHelpPopup)}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <img
            src="https://samegamapassets.blob.core.windows.net/megamap/help_icon.png"
            alt="help"
          />
          <p className={styles.helpText}>Help</p>
        </div>
      </AppBar>

      {/* Training Videos Dropdown Menu */}
      {showTrainingVideosDropdown && (   // putted this condition because of in home it is loading we dont need that that way for all i have done in below also and in landing page also 
        <Popup
          anchor={trainingVideosRef.current}
          show={showTrainingVideosDropdown}
          popupClass=""
          style={{
            background: "transparent",
            boxShadow: "none",
            border: "none",
            marginTop: "10px",
            zIndex: 1020,
            marginLeft: "0",
          }}
        >
          <div
            data-popup="training-videos"
            style={{
              background: "#fff",
              borderRadius: "8px",
              width: "300px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              padding: "4px 0",
              border: "1px solid #e5e5e5",
            }}
          >
            {trainingVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => handleVideoClick(video)}
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  color: "#333",
                  fontSize: "14px",
                  transition: "background-color 0.2s",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f0f0f0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                {video.name}
              </div>
            ))}
          </div>
        </Popup>
      )}

      {/* Video Modal */}

      {showVideoModal && (
        <Modal
          show={showVideoModal}
          onClose={handleCloseVideoModal}
          styleName={styles.videoModal}
        >
          {selectedVideo && (
            <div style={{ width: "80vw", maxWidth: "1200px", padding: "12px" }}>
              <h2
                style={{
                  marginBottom: "12px",
                  color: "#0078d4",
                  fontSize: "16px",
                  marginTop: "0",
                }}
              >
                {selectedVideo.label || selectedVideo.name}
              </h2>
              <div
                style={{
                  width: "100%",
                  height: "60vh",
                  position: "relative",
                  zIndex: 10003,
                }}
              >
                {selectedVideo.url ? (
                  <Video
                    id={`training-video-${selectedVideo.id}`}
                    src={selectedVideo.url}
                    autoPlay={true}
                    height="100%"
                  />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      backgroundColor: "#f5f5f5",
                      borderRadius: "8px",
                      color: "#666",
                    }}
                  >
                    <p>
                      Video URL not configured. Please add a video URL for{" "}
                      {selectedVideo.name}.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </Modal>
      )}

      {/* Whiteboard Experiences Site Training Video Modal */}
      {showTeaserVideoModal && (
        <Modal
          show={showTeaserVideoModal}
          onClose={handleCloseTeaserVideoModal}
          styleName={styles.videoModal}
        >
          <div style={{ width: "80vw", maxWidth: "1200px", padding: "12px" }}>
            <h2
              style={{
                marginBottom: "12px",
                color: "#0078d4",
                fontSize: "16px",
                marginTop: "0",
              }}
            >
              Whiteboard Experiences Site Training Video
            </h2>
            <div
              style={{
                width: "100%",
                height: "60vh",
                position: "relative",
                zIndex: 10003,
              }}
            >
              <Video
                id="teaser-video"
                // src="https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/2bb12b2d-bc73-4a2e-a584-9d67a77595b6/Whiteboard-Video.ism/manifest(format=m3u8-cmaf)"
                src="https://ep-default-mediakind-common-demo.eastus.streaming.mediakind.com/3bf8ba04-4ab1-4172-b6c0-9f9d71e93224/CAIP SE Whiteboarding and Whiteb.ism/manifest(format=m3u8-cmaf)"
                autoPlay={true}
                height="100%"
              />
            </div>
          </div>
        </Modal>
      )}

      {/* Get Help Popup */}
      {showHelpPopup && (
        <Popup
          anchor={helpRef.current}
          show={showHelpPopup}
          popupClass=""
          style={{
            background: "transparent",
            boxShadow: "none",
            border: "none",
            marginTop: "10px",
            zIndex: 1020,
            marginLeft: "-22%x", // Move popup slightly to the left
          }}
        >
          {/* Inner box (your Get Help UI) */}
          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              width: "420px", // Increased width from 380px to 420px
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              padding: "20px",
              border: "1px solid #e5e5e5",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <h3 style={{ margin: "0", color: "#0078d4" }}>Get Help</h3>
              <button
                onClick={() => setShowHelpPopup(false)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-label="Close"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 6L6 18"
                    stroke="#666666"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 6L18 18"
                    stroke="#666666"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Message */}
            <label
              style={{
                fontWeight: 500,
                marginBottom: "6px",
                display: "block",
              }}
            >
              Message <span style={{ color: "red" }}>*</span>
            </label>
            <TextArea
              value={message}
              onChange={(e) => setMessage(e.value)}
              rows={4}
              placeholder="Please provide detailed information about your issue or question..."
              style={{
                width: "100%",
                marginBottom: "20px",
              }}
            />

            {/* Upload */}
            <label
              style={{
                fontWeight: 500,
                marginBottom: "6px",
                display: "block",
              }}
            >
              Upload Files (Optional)
            </label>
            <Upload
              batch={false}
              multiple={true}
              defaultFiles={files}
              onAdd={handleFileChange}
              onRemove={handleFileChange}
              withCredentials={false}
              saveUrl={
                "https://demos.telerik.com/kendo-ui/service-v4/upload/save"
              }
              removeUrl={
                "https://demos.telerik.com/kendo-ui/service-v4/upload/remove"
              }
              style={{ marginBottom: "20px" }}
            />

            {/* Submit */}
            <Button
              themeColor="primary"
              onClick={handleSubmit}
              style={{
                width: "100%",
                backgroundColor: "#0078d4",
                borderColor: "#0078d4",
                color: "#fff",
                fontWeight: "bold",
                marginTop: "20px",
              }}
            >
              Submit Help Request
            </Button>
          </div>
        </Popup>
      )}
    </>
  );
};

export default Header;
