import React from 'react';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import styles from './styles.module.scss';
import AzureHomeIcon from "../../../../assets/AzureHomeIcon";
import AzureLinkIcon from "../../../../assets/AzureLinkIcon";
import { setSelectedMenuItem } from '../../../../slices';
import { Video } from '../../../../components/MKPlayer';

interface VideoPlayerEmbedProps {
    videoUrl: string;
    title: string;
}

const VideoPlayerEmbed: React.FC<VideoPlayerEmbedProps> = ({ videoUrl, title }) => {
    const history = useHistory();
    const dispatch = useDispatch();
    const { isChatOpen } = useSelector((state: any) => state.demo || {});

    // Generate a unique ID from the URL (sanitize for use as DOM ID)
    const videoId = videoUrl
        .split('/')
        .pop()
        ?.replace(/[^a-zA-Z0-9]/g, '-')
        .substring(0, 50) || 'video-player';

    return (
        <>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "10px",
                    margin: "15px 21px 0px 11px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "flex-end",
                        gap: "10px",
                        flex: 1,
                    }}
                >
                    <button
                        style={{
                            padding: "5px 15px",
                            cursor: "pointer",
                            backgroundColor: "#0078d4",
                            color: "white",
                            border: "1px solid #0078d4",
                            borderRadius: "5px",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {title}
                    </button>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {/* External link icon */}
                    <div
                        onClick={() => window.open(videoUrl, "_blank")}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                window.open(videoUrl, "_blank");
                            }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label="Open video in new tab"
                        title="Open video in new tab"
                        style={{ cursor: "pointer" }}
                    >
                        <div>
                            <AzureLinkIcon />
                        </div>
                    </div>
                    {/* Home icon */}
                    <div style={{ cursor: "pointer" }}>
                        <div
                            onClick={() => {
                                dispatch(setSelectedMenuItem(null));
                                history.push("/home");
                            }}
                        >
                            <AzureHomeIcon />
                        </div>
                    </div>

                    {/* Help component - hidden for now */}
                    {/* <Help demoName={title} /> */}
                </div>
            </div>
            <div 
                className={`${styles.container} ${isChatOpen ? styles.withChatbot : ''}`} 
                style={{ margin: "10px 20px 20px 20px" }}
            >
                <div className={styles.videoContent}>
                    <div
                        className={styles.videoContainer}
                        style={{
                            backgroundColor: "#000",
                            overflow: "hidden",
                            position: "relative",
                            height: "calc(100vh - 130px)",
                            width: "100%",
                            border: "1px solid #d0d0d0",
                            borderRadius: "4px",
                        }}
                    >
                        {/* Video player */}
                        <Video
                            id={videoId}
                            src={videoUrl}
                            autoPlay={false}
                            height="100%"
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default VideoPlayerEmbed;

