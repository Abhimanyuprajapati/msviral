import { useHistory } from 'react-router-dom';
import AzureHomeIcon from '../../assets/AzureHomeIcon';
import Help from '../LandingPage/Help';
import styles from './TechExcelView.module.scss';
import { useRef, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedMenuItem } from '../../slices';

export const TechExcelView = () => {
     const { isChatOpen } = useSelector((state:any) => state?.demo || {});
  const LIVE_WHITEBOARD_URL =
    'https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ER9nxZNnCNBBjLes2GRTrNABaP4QbF1Gj_iQfG9ipyWzbQ?e=PNxwMx';
  const COPY_WHITEBOARD_URL =
    'https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/EUhhjpHdzQ5Imph-l2WGZBsBlYq0xUQhMHv4wH6XIM2X0g?e=htr3wT';
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

      const history = useHistory();
    const dispatch = useDispatch();
  const handleZoomIn = () => {
    setScale(prev => Math.min(prev + 0.2, 3)); // max zoom x3
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev - 0.2, 0.5)); // min zoom 0.5x
  };

  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Panning functions with boundary constraints - now works even without zoom
  const handleMouseDown = (e: React.MouseEvent) => {
    // Left click for panning (now works even without zoom)
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
      e.preventDefault(); // Prevent default behavior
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
          y: newY
        });
      }
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (e.button === 0) { // Only for left click
      setIsDragging(false);
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch events for mobile with boundary constraints
  const handleTouchStart = (e: React.TouchEvent) => {
    // Touch events for mobile
    if (e.touches.length === 1 && containerRef.current) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y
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
          y: newY
        });
      }
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <>
       <div style={{ display: "flex", alignItems: "center", gap: "12px", justifyContent: "flex-end", marginRight:"12px", marginTop:"5px" }}>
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
          <Help demoName={"Tech Excel"} />
        </div>

    <div
    className={isChatOpen ? `${styles.containerMini} ` : `${styles.container} `}
           style={{
              width: isChatOpen? "calc(74% - 30px)" : "",
            }}
>

      <div 
        ref={containerRef}
        className={styles.mapContainer} 
        style={{
          backgroundColor: 'aliceblue',
          overflow: 'auto', // Changed to auto to enable scrolling
          position: 'relative',
          height: 'calc(100vh - 75px)',
          // width: isChatOpen ? "calc(74% - 30px)" : "100%",
        }}
      >
        <img
          ref={imgRef}
          src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/TechExcel-AI-Apps-and-Agents.png"
          alt="TechExcel AI Apps and Agents"
          className={styles.mapImageDemo}
          style={{
            transform: `translate(0, 0) scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)`,
            transition: isDragging ? 'none' : 'transform 0.2s ease',
            width: '100%', // Keep width at 100%
            height: 'auto', // Changed to auto to maintain aspect ratio
            objectFit: 'contain',
            cursor: isDragging ? 'grabbing' : 'grab', // Always show grab cursor now
            position: 'absolute',
            top: '0',
            left: '0',
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        />
      </div>
      {/* Zoom controls - moved outside scrollable container to be sticky */}
      <div className={styles.zoomControls}>
        <button
          className={styles.zoomButton}
          onClick={handleZoomIn}
          aria-label="Zoom in"
          title="Zoom in"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45-.83-.7-1.79-.7-2.8 0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z" />
          </svg>
        </button>
      </div>
      {/* Whiteboard action buttons */}
      <div className={styles.linkButtonsContainer}>
        <button
          type="button"
          className={styles.linkButton}
          onClick={() => window.open(LIVE_WHITEBOARD_URL, '_blank')}
          title="Live whiteboard"
        aria-label="Live whiteboard"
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
          <span>Live Whiteboard Template</span>
        </button>
        <button
          type="button"
          className={styles.linkButton}
          onClick={() => window.open(COPY_WHITEBOARD_URL, '_blank')}
          title="Copy whiteboard template"
          aria-label="Copy whiteboard template"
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
          <span>Copy Whiteboard Template</span>
        </button>
      </div>

    </div>
    </>
  );
};