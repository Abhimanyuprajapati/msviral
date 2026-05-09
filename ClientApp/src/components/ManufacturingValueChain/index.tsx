import React, { useState, useRef, useEffect } from "react";
// @ts-ignore
import styles from "./styles.module.scss";
import AzureHomeIcon from "../../assets/AzureHomeIcon";
import Help from "../LandingPage/Help";
import { setSelectedMenuItem } from "../../slices";
import { useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

interface ManufacturingValueChainProps {
  selectedSubmenuName: string;
}

// Define the configuration for manufacturing value chain
interface SubmenuConfig {
  imageUrl: string;
  liveLinkUrl: string;
  copyLinkUrl: string;
}

const ManufacturingValueChain: React.FC<ManufacturingValueChainProps> = ({
  selectedSubmenuName,
}) => {
  // State for image panning and zooming
       const { isChatOpen } = useSelector((state:any) => state?.demo || {});
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [submenuConfig, setSubmenuConfig] = useState<SubmenuConfig>({
    imageUrl: "",
    liveLinkUrl: "",
    copyLinkUrl: "",
  });
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const history = useHistory();
  const dispatch = useDispatch();
  
  // Update config for manufacturing value chain diagram
  useEffect(() => {
    const configMap: Record<string, SubmenuConfig> = {
      "manufacturing-value-chain": {
        imageUrl:
          "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Manufacturing-Industry-Whiteboard.png",
        liveLinkUrl:
          "https://microsoftapc-my.sharepoint.com/:wb:/r/personal/v-mithiyadav_microsoft_com/Documents/Whiteboards/Manufacturing%20Industry%20Whiteboard%20.whiteboard?d=wd820a6793e4f42cf898013cae2d99ae9&csf=1&web=1&e=VZanir&isSPOFile=1&xsdata=MDV8MDJ8fDgyOGNiYzRkMmU1MTQ2YjUyM2I5MDhkZTMxMDYxMzczfDcyZjk4OGJmODZmMTQxYWY5MWFiMmQ3Y2QwMTFkYjQ3fDB8MHw2MzkwMDIwOTkyOTkwNjY4MDl8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDJOb1lYUnpMekU1T2pNNE5HRXdaVGszTFRBeE5qQXRORFl4WlMwNVl6bGtMVFJrT1dJME5XVXdOVEZoWkY4M1pUazNNV00xWXkxaE5UWTFMVFJtTmpndE9EZ3lOeTAzWVRCbU1tWTRZelJpWWpsQWRXNXhMbWRpYkM1emNHRmpaWE12YldWemMyRm5aWE12TVRjMk5EWXhNekV5T0RVMk5RPT18ODBiNDEyMTBlYmE0NGQ0NDk0M2EwOGRlMzEwNjEzNzJ8NjkwMjNjNWI2YjYyNDZhOGIwNzlhMWRlZDI1ZWIyMjU%3D&sdata=T1BKclg4VHI4OXpjbTZmUUYzMThZaFNKVHpQNjVDVXFDaGlmQ1lkOC9Vcz0%3D&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Cprince.d%40waferwire.com",
        copyLinkUrl:
          "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/IQDumi-n_aeRTJ-LCalL49beAflPkEa0tXInP30bsDSCHig?e=oaswQj&xsdata=MDV8MDJ8fGFiODAyYWE3ODY4YTQxZTkyNDljMDhkZTMxMTMxNTk4fDcyZjk4OGJmODZmMTQxYWY5MWFiMmQ3Y2QwMTFkYjQ3fDB8MHw2MzkwMDIxNTUxNjk2NTE5Nzl8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDJOb1lYUnpMekU1T21ZMk5XSTBPV0l5T0RBNVpEUmlOamxoTURVNFpXSmlZVE5pTmpkaU5qbGxRSFJvY21WaFpDNTJNaTl0WlhOellXZGxjeTh4TnpZME5qRTROekUyTkRJNHw4NWMyZDc3MmJmM2I0NTY0OWI5OTA4ZGUzMTEzMTU5N3w3ODQ4MDQ2OThjZDk0YjZlYTVhNWFjMTVlNzZjNDdjMQ%3D%3D&sdata=L21RMjJKcGhuNWVoeFhoMW84ZU1SaU9hZUk0a0Fud1NKQnJYTFNRcDl4dz0%3D&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Cprince.d%40waferwire.com",
      },
    };

    const config = configMap["manufacturing-value-chain"] || {
      imageUrl: "",
      liveLinkUrl: "",
      copyLinkUrl: "",
    };
    
    setSubmenuConfig(config);
    // Reset zoom and position when submenu changes
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, []);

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

  // Add mouse wheel zoom functionality
  const handleWheelZoom = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY;
    const zoomIntensity = 0.1;
    
    setScale((prevScale) => {
      let newScale = prevScale;
      if (delta < 0) {
        // Zoom in
        newScale = Math.min(prevScale + zoomIntensity, 3); // max zoom x3
      } else {
        // Zoom out
        newScale = Math.max(prevScale - zoomIntensity, 0.5); // min zoom 0.5x
      }
      return newScale;
    });
  };

  // Add keyboard shortcut for reset zoom (R key)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if the pressed key is 'R' or 'r'
      if (e.key === 'R' || e.key === 'r') {
        // Reset zoom and position
        setScale(1);
        setPosition({ x: 0, y: 0 });
      }
    };

    // Add event listener for keydown
    window.addEventListener('keydown', handleKeyDown);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Panning functions with boundary constraints
  const handleMouseDown = (e: React.MouseEvent) => {    // Left click for panning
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
            Manufacturing Value Chain Diagram
          </button>
        </div>

        {/* Home icon and Help icon on the right side */}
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
          <Help demoName={"Manufacturing Value Chain"} />
        </div>
      </div>
      <div className={styles.container} 
        style={{
              width: isChatOpen? "calc(76% - 30px)" : "",
            }}
      >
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
            onWheel={handleWheelZoom}
          >            <img
              ref={imgRef}
              src={submenuConfig.imageUrl}
              alt="Manufacturing Value Chain Diagram"
              className={styles.mapImageDemo}
              style={{
                transform: `translate(-50%, -50%) scale(${scale}) translate(${
                  position.x / scale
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
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center",
                  color: "#666",
                }}
              >
                <p>No image configured for Manufacturing Value Chain Diagram</p>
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
                {submenuConfig.liveLinkUrl && (
                  <button
                    onClick={() =>
                      window.open(submenuConfig.liveLinkUrl, "_blank")
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        window.open(submenuConfig.liveLinkUrl, "_blank");
                      }
                    }}
                    className={styles.actionButton}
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
                )}

                {submenuConfig.copyLinkUrl && (
                  <button
                    onClick={() =>
                      window.open(submenuConfig.copyLinkUrl, "_blank")
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        window.open(submenuConfig.copyLinkUrl, "_blank");
                      }
                    }}
                    className={styles.actionButton}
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
      </div>
    </>
  );
};

export default ManufacturingValueChain;