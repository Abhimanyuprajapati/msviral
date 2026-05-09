import React from 'react';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import styles from './styles.module.scss';
import AzureHomeIcon from "../../../../assets/AzureHomeIcon";
import AzureLinkIcon from "../../../../assets/AzureLinkIcon";
import { setSelectedMenuItem } from '../../../../slices';
import Help from '../../../../components/ArchitectureLandingPage/Help';
import { Video } from '../../../../components/MKPlayer';

interface SharePointEmbedProps {
    sharePointUrl: string;
    title: string;
    videoUrl?: string;
    imageUrl?: string;
}

const SharePointEmbed: React.FC<SharePointEmbedProps> = ({ sharePointUrl, title, videoUrl, imageUrl }) => {
    const history = useHistory();
    const dispatch = useDispatch();
    const { isChatOpen } = useSelector((state: any) => state.demo || {});

    // Generate a unique ID from the video URL (sanitize for use as DOM ID)
    const videoId = videoUrl
        ? videoUrl
            .split('/')
            .pop()
            ?.replace(/[^a-zA-Z0-9]/g, '-')
            .substring(0, 50) || 'video-player'
        : 'sharepoint-embed';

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
                        onClick={() => window.open(sharePointUrl, "_blank")}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                window.open(sharePointUrl, "_blank");
                            }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label="Open SharePoint page in new tab"
                        title="Open SharePoint page in new tab"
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
                <div className={styles.sharePointContent}>
                    <div
                        className={styles.iframeContainer}
                        style={{
                            backgroundColor: videoUrl ? "#000" : "#fff",
                            overflow: "hidden",
                            position: "relative",
                            height: "calc(100vh - 130px)",
                            width: "100%",
                            border: "1px solid #d0d0d0",
                            borderRadius: "4px",
                            ...(imageUrl && {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            })
                        }}
                    >
                        {/* SharePoint link icon in top left */}
                        <div
                            className={styles.sharePointLinkIcon}
                            onClick={() => window.open(sharePointUrl, "_blank")}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    window.open(sharePointUrl, "_blank");
                                }
                            }}
                            tabIndex={0}
                            role="button"
                            aria-label="Open SharePoint page in new tab"
                            title="Open SharePoint page in new tab"
                        >
                            <AzureLinkIcon />
                        </div>
                        {imageUrl ? (
                            /* Image display */
                            <img
                                src={imageUrl}
                                alt={title}
                                style={{
                                    maxWidth: "100%",
                                    maxHeight: "100%",
                                    height: "auto",
                                    objectFit: "contain",
                                    display: "block"
                                }}
                            />
                        ) : videoUrl ? (
                            /* Video player for HLS content */
                            <Video
                                id={videoId}
                                src={videoUrl}
                                autoPlay={false}
                                height="100%"
                            />
                        ) : (
                            /* Iframe for SharePoint content */
                        <iframe
                            src={sharePointUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 'none', display: 'block' }}
                            title={title}
                            allowFullScreen
                        />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default SharePointEmbed;

