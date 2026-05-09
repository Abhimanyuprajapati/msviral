import { useState, useRef, useEffect } from "react";
import styles from "./Expanded.module.scss";

const Expanded = ({ 
  title, 
  description, 
  additionalText = [], 
  number = "1",
  position 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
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
        // Pole height - fixed height for the glowing white pole
        const cardHeight = mainCardRef.current?.offsetHeight || 110;
        shadowLayerRef.current.style.height = `60px`;
        shadowLayerRef.current.style.bottom = `-60px`;
      };
      
      updateShadowHeight();
      const timeoutId = setTimeout(updateShadowHeight, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [isExpanded]);

  useEffect(() => {
    if (mainCardRef.current && numberCircleRef.current) {
      const updateNumberPosition = () => {
        // Position number circle at the top center of the card
        numberCircleRef.current.style.top = `-14px`;
      };
      
      updateNumberPosition();
      const timeoutId = setTimeout(updateNumberPosition, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [isExpanded]);

  useEffect(() => {
    if (mainCardRef.current && cardContainerRef.current && numberCircleRef.current) {
      const updateCardPosition = () => {
        // With number circle at top, we don't need to adjust position
        // The card expands downward naturally
        cardContainerRef.current.style.transform = "translate(-50%, -50%)";
      };
      
      updateCardPosition();
      const timeoutId = setTimeout(updateCardPosition, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [isExpanded]);

  return (
    <div 
      ref={cardContainerRef}
      className={`${styles.cardContainer} ${isExpanded ? styles.expanded : ''}`}
      style={position ? {
        top: position.top,
        left: position.left,
        transform: "translate(-50%, -50%)"
      } : {}}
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
        <div 
          ref={numberCircleRef}
          className={styles.numberCircle}
        >
          <div className={styles.number}>{number}</div>
        </div>
        
        <div className={styles.gradientHeader}>
          <div className={styles.title}>{title}</div>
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
          </div>
        )}
      </div>
    </div>
  );
};

export default Expanded;

