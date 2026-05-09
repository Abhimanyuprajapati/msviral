import { useState, useRef, useEffect } from "react";
import { ArrowMaximizeFilled, ArrowMinimizeFilled } from "@fluentui/react-icons";
import styles from "./Expanded.module.scss";

const Expanded = ({ 
  title, 
  description, 
  additionalText = [], 
  links = [],
  number = "1",
  position,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
   const [currentPosition, setCurrentPosition] = useState(position);
  const mainCardRef = useRef(null);
  const shadowLayerRef = useRef(null);
  const numberCircleRef = useRef(null);
  const cardContainerRef = useRef(null);
  const collapsedHeightRef = useRef(110);
  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    if (mainCardRef.current && shadowLayerRef.current) {
      const updateShadowHeight = () => {
        const cardHeight = mainCardRef.current?.offsetHeight || 210;
        shadowLayerRef.current.style.height = `${cardHeight + 5}px`;
      };
      
      updateShadowHeight();
      const timeoutId = setTimeout(updateShadowHeight, 100);
      return () => clearTimeout(timeoutId);
    }


  }, [isExpanded]);


  useEffect(() => {
    if (mainCardRef.current && cardContainerRef.current && numberCircleRef.current) {
      const updateCardPosition = () => {
        const currentHeight = mainCardRef.current?.offsetHeight || 110;
        
        // Store collapsed height on first render
        if (!isExpanded && currentHeight > 0) {
          collapsedHeightRef.current = currentHeight;
        }
        
        // Calculate height difference
        const heightDiff = currentHeight - collapsedHeightRef.current;
        
        // Move card up slightly when expanded to keep top visible
        // Reduced movement for minimal upward shift
        if (isExpanded && heightDiff > 0) {
          const moveUp = heightDiff / 4;
          cardContainerRef.current.style.transform = `translate(-50%, calc(-50% - ${moveUp}px))`;
        } else {
          cardContainerRef.current.style.transform = "translate(-50%, -50%)";
        }
      };
      
      updateCardPosition();
      const timeoutId = setTimeout(updateCardPosition, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [isExpanded]);

  return (
    <>
    <div 
      ref={cardContainerRef}
      className={`${styles.cardContainer}`}
      style={{
        top: position.top,
        left: position.left,
        transform: "translate(-50%, -50%)",
      }}

      onClick={handleClick}
    >
      <div 
        ref={shadowLayerRef}
        className={styles.shadowLayer}
      />
      
      <div 
        ref={mainCardRef}
        className={`${styles.mainCard} ${isExpanded ? styles.mainCardExpanded : ''}`}
      >
        <div className={styles.gradientHeader}>
          <div className={styles.numberIconContainer}>
            <div className={styles.spacer}></div>
            <div 
              ref={numberCircleRef}
              className={styles.numberCircle}
            >
              <div className={styles.number}>{number}</div>
            </div>
            <div className={styles.expandIcon}>
              {isExpanded ? (
                <ArrowMinimizeFilled />
              ) : (
                <ArrowMaximizeFilled />
              )}
            </div>
          </div>
          <div 
            className={styles.title}
          >
            {title}
          </div>
          <div 
            className={styles.subtitle}
            dangerouslySetInnerHTML={{ __html: `(${description.replace(/\n/g, '<br/>')})` }} 
          />
        </div>

        {isExpanded && (
          <div className={styles.descriptionSection}>
            {additionalText.map((text, index) => (
              <div key={index} className={styles.descriptionText}>
                {text}
              </div>
            ))}
            {links && links.length > 0 && (
              <ul className={styles.linksSection}>
                {links.map((link, index) => (
                  <li key={index} className={styles.linkItem}>
                    <a
                      href={link.url}
                      target={link.url.startsWith('http') ? "_blank" : "_self"}
                      rel={link.url.startsWith('http') ? "noopener noreferrer" : ""}
                      className={styles.link}
                      onClick={(e) => {
                        if (link.url === '#') {
                          e.preventDefault();
                          // Handle teaser video action if needed
                        }
                        e.stopPropagation();
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>

    </>
  );
};

export default Expanded;