import { useState } from 'react';
import styles from './styles.module.scss';
import { IosArrow24Filled } from '@fluentui/react-icons';

export const Accordion = ({ items, defaultOpen, className, onClick }) => {
  const [expandedItems, setExpandedItems] = useState(
    defaultOpen ? [0, 1, 2] : []
  );

  const toggleItem = (index) => {
    if (expandedItems.includes(index)) {
      setExpandedItems(expandedItems.filter((item) => item !== index));
    } else {
      setExpandedItems([...expandedItems, index]);
    }
  };

  return (
    <div
      className={`${styles.accordion} ${className}`}
      onClick={() => onClick?.()}
    >
      {items?.map((item, index) => (
        <div key={index}>
          {/* Title of the accordion item with arrow icon */}
          <div
            className={`${styles.accordionHeader} ${
              expandedItems.includes(index) && styles.rotate
            }`}
            onClick={() => toggleItem(index)}
          >
            {item.title}
            <IosArrow24Filled />
          </div>
          {/* Content of the accordion item, shown if the item is expanded */}
          {expandedItems.includes(index) && <div>{item.content}</div>}
        </div>
      ))}
    </div>
  );
};
