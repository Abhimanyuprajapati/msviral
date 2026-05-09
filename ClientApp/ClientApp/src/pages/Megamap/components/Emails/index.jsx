import React, { useEffect, useState } from 'react';
import styles from './styles.module.scss';
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
} from 'react-accessible-accordion';
import 'react-accessible-accordion/dist/fancy-example.css';
import { useSelector } from 'react-redux';

export const Emails = () => {
  const { emails } = useSelector((state) => state.demo);
  const [selectedItem, setSelectedItem] = useState(emails[0].emails[0]);
  const [activeItem, setActiveItem] = useState(emails[0].emails[0]?.id);

  const handleItemClick = (itemId) => {
    setActiveItem(itemId);
  };

  return (
    <div className={styles.wrapper}>
      {/* <div className={styles.emailBanner}>
        <img src={emailBanner} alt="email-banner" />
      </div> */}
      {/* <div className={styles.headerTitle}>
        <div className={styles.emailLaunchHeader}>What is a DREAM Demo ?</div>
        <br />
        <div>
          Industry DREAM Demos are realistic, clickable demos that are based on
          actual customer engagements. They cover a range of industry scenarios
          in story form. These can be used to help both Business Decision Makers
          (BDMs) and Technical Decision Makers (TDMs) envision how to bring Data
          & AI to life in their organization. The walkthrough material offers
          step by step guidance on how to land this with customers. DREAM Demos
          in a Box (also known as DPoCs) are packaged Industry Scenario DREAM
          Demos with ARM templates that can be deployed in a customer’s
          subscription using the CAPE tool in just a few hours, enabling
          customers to test out the demo scenarios.
        </div>
      </div> */}
      <div className={styles.container}>
        <div className={styles['demo-list']}>
          <div className={styles.accordionHeader}>Industries</div>
          <Accordion
            allowZeroExpanded
            className={styles.accordion}
            preExpanded={['Microsoft Fabric']}
          >
            {emails?.map((item) => (
              <AccordionItem
                className={styles.accordionItem}
                uuid={item.industry}
                key={item.industry}
              >
                <AccordionItemHeading>
                  <AccordionItemButton className={styles.accordionButton}>
                    <div className={styles.accordionTitle}>{item.industry}</div>
                  </AccordionItemButton>
                </AccordionItemHeading>
                {item.emails?.map((item) => (
                  <AccordionItemPanel
                    onClick={() => {
                      if (item.id !== selectedItem.id) {
                        handleItemClick(item.id);
                        setSelectedItem(item);
                      }
                    }}
                    className={styles.accordionPanel}
                  >
                    <div
                      style={{ cursor: `pointer`, paddingLeft: `25px` }}
                      className={`${
                        activeItem === item.id ? styles.activeItem : ''
                      }`}
                    >
                      {item.title}
                    </div>
                  </AccordionItemPanel>
                ))}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className={styles.separator}></div>

        <div className={styles['demo-view']}>
          {selectedItem?.id &&
            (selectedItem?.mediaLink?.includes('.pdf') ? (
              <embed
                src={selectedItem.mediaLink}
                type="application/pdf"
                width="100%"
                style={{ height: '99%' }}
              />
            ) : (
              <img
                style={{ width: '100%' }}
                src={selectedItem.mediaLink}
                alt={selectedItem.title}
              />
            ))}
        </div>
      </div>
    </div>
  );
};
