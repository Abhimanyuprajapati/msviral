import React, { useState, useRef, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import styles from './styles.module.scss';
import AzureHomeIcon from "../../assets/AzureHomeIcon";
import { setSelectedMenuItem } from '../../slices';
import Help from '../ArchitectureLandingPage/Help';

interface WhiteboardResourcesProps {
    selectedSubmenuName: string;
}

// Define the configuration for each submenu
interface SubmenuConfig {
    imageUrl: string;
    liveLinkUrl: string;
    copyLinkUrl: string;
}

const WhiteboardResources: React.FC<WhiteboardResourcesProps> = ({ selectedSubmenuName }) => {
    const history = useHistory();
    const dispatch = useDispatch();
    const { isChatOpen } = useSelector((state) => state.demo || {});
    // State for image panning and zooming
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [submenuConfig, setSubmenuConfig] = useState<SubmenuConfig>({
        imageUrl: "",
        liveLinkUrl: "",
        copyLinkUrl: ""
    });
    const imgRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Update config based on selected submenu
    useEffect(() => {
        const configMap: Record<string, SubmenuConfig> = {
            "value-chain-diagram": {
                imageUrl: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/ValueChainDiagram.png",
                liveLinkUrl: "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EX_-wUW9J5VEvjzhV3lXGhoBkqTen3ZB-P7Nyvv0NMgfNQ?e=CZlH2I",
                copyLinkUrl: "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ETvfnY9odVJDu2RdYhjZ96sBAfoLIsIodMkBqO0ZNMESgA?e=OQNnyd"
            },
            "benefits-dependency-network": {
                imageUrl: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/BenefitsDependencyNetwork.png",
                liveLinkUrl: "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EVMmoKVpGgNAlEcIgCjYjgUB5rhaJVR5VuCds2IxE96EUQ?e=89u9ZS",
                copyLinkUrl: "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EcSF7wc1OgpOkmrrKnqtN2QBtjN-MGlgMUODaDQM9JxBew?e=GwmnR1"
            },
            "horizon-strategy": {
                imageUrl: "https://sttechexperiencesassets.blob.core.windows.net/techexperience/3HorizonStrategy.png",
                liveLinkUrl: "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/Edl4e04Y_61JomjrSF0dvokBhvECsZ7q-OLTE8-ZKOR2ng?e=ITbrfS",
                copyLinkUrl: "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EYfKyHJYfn1GsHgAyEVW5c0BAPP4M2mhF_79aD0_0dAhJw?e=Kv7iOs"
            }
        };

        const config = configMap[selectedSubmenuName] || {
            imageUrl: "",
            liveLinkUrl: "",
            copyLinkUrl: ""
        };

        setSubmenuConfig(config);
        // Reset zoom and position when submenu changes
        setScale(1);
        setPosition({ x: 0, y: 0 });
    }, [selectedSubmenuName]);

    const handleZoomIn = () => {
        setScale((prev) => Math.min(prev + 0.2, 3)); // max zoom x3
    };

    const handleZoomOut = () => {
        setScale((prev) => Math.max(prev - 0.2, 0.5)); // min zoom 0.5x
    };

    const handleResetZoom = () => {
        setScale(1);
        setPosition({ x: 0, y: 0 });
    };

    // Panning functions with boundary constraints
    const handleMouseDown = (e: React.MouseEvent) => {
        // Left click for panning
        if (e.button === 0) {
            setIsDragging(true);
            setDragStart({
                x: e.clientX - position.x,
                y: e.clientY - position.y,
            });
            e.preventDefault();
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging && containerRef.current) {
            const containerRect = containerRef.current.getBoundingClientRect();
            const imgRect = imgRef.current?.getBoundingClientRect();

            if (imgRect) {
                // Calculate the boundaries based on the container and scaled image
                const scaledWidth = imgRect.width * scale;
                const scaledHeight = imgRect.height * scale;

                // Calculate the maximum allowed positions to keep image within container
                const maxX = Math.max(0, (scaledWidth - containerRect.width) / 2);
                const maxY = Math.max(0, (scaledHeight - containerRect.height) / 2);

                // Calculate new position
                let newX = e.clientX - dragStart.x;
                let newY = e.clientY - dragStart.y;

                // Constrain the position within boundaries
                newX = Math.max(-maxX, Math.min(maxX, newX));
                newY = Math.max(-maxY, Math.min(maxY, newY));

                setPosition({
                    x: newX,
                    y: newY,
                });
            }
        }
    };

    const handleMouseUp = (e: React.MouseEvent) => {
        if (e.button === 0) {
            // Only for left click
            setIsDragging(false);
        }
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    // Touch events for mobile with boundary constraints
    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length === 1 && containerRef.current) {
            setIsDragging(true);
            setDragStart({
                x: e.touches[0].clientX - position.x,
                y: e.touches[0].clientY - position.y,
            });
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (isDragging && e.touches.length === 1 && containerRef.current) {
            const containerRect = containerRef.current.getBoundingClientRect();
            const imgRect = imgRef.current?.getBoundingClientRect();

            if (imgRect) {
                // Calculate the boundaries based on the container and scaled image
                const scaledWidth = imgRect.width * scale;
                const scaledHeight = imgRect.height * scale;

                // Calculate the maximum allowed positions to keep image within container
                const maxX = Math.max(0, (scaledWidth - containerRect.width) / 2);
                const maxY = Math.max(0, (scaledHeight - containerRect.height) / 2);

                // Calculate new position
                let newX = e.touches[0].clientX - dragStart.x;
                let newY = e.touches[0].clientY - dragStart.y;

                // Constrain the position within boundaries
                newX = Math.max(-maxX, Math.min(maxX, newX));
                newY = Math.max(-maxY, Math.min(maxY, newY));

                setPosition({
                    x: newX,
                    y: newY,
                });
            }
        }
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
    };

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
                {/* <div>
                    <div style={{ cursor: "pointer" }}>
                        <div
                            onClick={() => {
                                // Update Redux store to clear selected menu item
                                dispatch(setSelectedMenuItem(null));
                                // Navigate back to landing page
                                history.push("/home");
                            }}
                        >
                            <AzureHomeIcon />
                        </div>
                    </div>
                </div> */}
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
                        {selectedSubmenuName === "value-chain-diagram" && "Value Chain Diagram"}
                        {selectedSubmenuName === "benefits-dependency-network" && "Benefits Dependency Network"}
                        {selectedSubmenuName === "horizon-strategy" && "3 Horizon Strategy"}
                        {!["value-chain-diagram", "benefits-dependency-network", "horizon-strategy"].includes(selectedSubmenuName) && selectedSubmenuName}
                    </button>
                </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Home icon */}
          <div style={{ cursor: "pointer" }}>
            <div
              onClick={() => {
                // Update Redux store to clear selected menu item
                dispatch(setSelectedMenuItem(null));
                // Navigate back to landing page
                history.push("/home");
              }}
            >
              <AzureHomeIcon />
            </div>
          </div>

          {/* Help component */}
          <Help demoName={selectedSubmenuName || "Whiteboard Resources"} />
        </div>
            </div>
            <div 
                className={`${styles.container} ${isChatOpen ? styles.withChatbot : ''}`} 
                style={{ margin: "20px" }}
            >
                {selectedSubmenuName ? (
                    <div className={styles.resourceContent}>


                        <div
                            ref={containerRef}
                            className={styles.mapContainer}
                            style={{
                                backgroundColor: "aliceblue",
                                overflow: "hidden",
                                position: "relative",
                                height: "calc(100vh - 200px)",
                                width: "100%",
                            }}
                        >
                            <img
                                ref={imgRef}
                                src={submenuConfig.imageUrl}
                                alt={`${selectedSubmenuName} Template`}
                                className={styles.mapImageDemo}
                                style={{
                                    transform: `translate(-50%, -50%) scale(${scale}) translate(${position.x / scale
                                        }px, ${position.y / scale}px)`,
                                    transition: isDragging ? "none" : "transform 0.2s ease",
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "contain",
                                    cursor: isDragging ? "grabbing" : "grab",
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    display: submenuConfig.imageUrl ? "block" : "none",
                                }}
                                onMouseDown={handleMouseDown}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseLeave}
                                onTouchStart={handleTouchStart}
                                onTouchMove={handleTouchMove}
                                onTouchEnd={handleTouchEnd}
                            />

                            {/* Show message if no image URL is configured */}
                            {!submenuConfig.imageUrl && (
                                <div style={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)",
                                    textAlign: "center",
                                    color: "#666"
                                }}>
                                    <p>No image configured for {selectedSubmenuName}</p>
                                    <p>Please update the configuration in the component.</p>
                                </div>
                            )}

                            {/* Zoom controls */}
                            <div className={styles.zoomControls}>
                                <button
                                    className={styles.zoomButton}
                                    onClick={handleZoomIn}
                                    aria-label="Zoom in"
                                    title="Zoom in"
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                                        <path d="M12 10h-2v2H9v-2H7V9h2V7h1v2h2v1z" />
                                    </svg>
                                </button>
                                <button
                                    className={styles.zoomButton}
                                    onClick={handleZoomOut}
                                    aria-label="Zoom out"
                                    title="Zoom out"
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                                        <path d="M7 9h5v1H7z" />
                                    </svg>
                                </button>
                                <button
                                    className={styles.zoomButton}
                                    onClick={handleResetZoom}
                                    aria-label="Reset zoom"
                                    title="Reset zoom"
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45-.83-.7-1.79-.7-2.8 0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z" />
                                    </svg>
                                </button>
                            </div>

                            {/* Right-click hint for panning */}
                            {scale > 1 && (
                                <div
                                    style={{
                                        position: "absolute",
                                        bottom: "70px",
                                        left: "16px",
                                        background: "rgba(0, 0, 0, 0.7)",
                                        color: "white",
                                        padding: "5px 10px",
                                        borderRadius: "4px",
                                        fontSize: "12px",
                                        zIndex: 10,
                                    }}
                                >
                                    Right-click + Drag to pan
                                </div>
                            )}

                            {/* Live and Copy Whiteboard template buttons (top-right) */}
                            {submenuConfig.liveLinkUrl || submenuConfig.copyLinkUrl ? (
                                <div
                                    style={{
                                        position: "absolute",
                                        top: "5px",
                                        right: "8px",
                                        display: "flex",
                                        gap: "10px",
                                        zIndex: 1001,
                                        flexDirection: "column",
                                    }}
                                >
                                    {/* {submenuConfig.liveLinkUrl && (
                  <button
                    onClick={() => window.open(submenuConfig.liveLinkUrl, "_blank")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        window.open(submenuConfig.liveLinkUrl, "_blank");
                      }
                    }}
                    className={styles.liveButton}
                    title="Live whiteboard"
                    aria-label="Live whiteboard"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 12px",
                      background: "#fff",
                      color: "#0078d4",
                      border: "1px solid #b6d4f6",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                        fill="#0078d4"
                      />
                    </svg>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>
                      Live Whiteboard Template
                    </span>
                  </button>
                )} */}

                                    {submenuConfig.copyLinkUrl && (
                                        <button
                                            onClick={() => window.open(submenuConfig.copyLinkUrl, "_blank")}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" || e.key === " ") {
                                                    e.preventDefault();
                                                    window.open(submenuConfig.copyLinkUrl, "_blank");
                                                }
                                            }}
                                            className={styles.copyButton}
                                            title="Copy whiteboard template"
                                            aria-label="Copy whiteboard template"
                                            style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                gap: "8px",
                                                padding: "8px 12px",
                                                background: "#fff",
                                                color: "#0078d4",
                                                border: "1px solid #b6d4f6",
                                                borderRadius: "8px",
                                                cursor: "pointer",
                                            }}
                                        >
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
                                                    fill="#0078d4"
                                                />
                                            </svg>
                                            <span style={{ fontWeight: 600, fontSize: 14 }}>
                                                Copy Whiteboard Template
                                            </span>
                                        </button>
                                    )}
                                </div>
                            ) : null}
                        </div>
                    </div>
                ) : (
                    <p>Please select a submenu to view resources</p>
                )}
            </div>
        </>
    );
};

export default WhiteboardResources;