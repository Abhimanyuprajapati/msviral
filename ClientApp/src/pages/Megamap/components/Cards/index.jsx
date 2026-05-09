import { useEffect, useContext, useState, useRef } from "react";
import { useHistory } from "react-router-dom";

import { HistoryContext } from "../../../../context/historyContext";
import styles from "./Cards.module.scss";
import { useWindowSize } from "../../../../hooks/useWindowSize";
import { Video } from "../../../../components/MKPlayer";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsChatOpen,
  setSelectedMenuItem,
  setReloadSideBar,
} from "../../../../slices";
import { API } from "../../../../services";
import { CopyButton } from "../../../../assets/icons/copyButton";
import AzureHomeIcon from "../../../../assets/AzureHomeIcon";
import Help from "../../../../components/LandingPage/Help";
const handleMouseOver = () => {
  const elements = document.querySelectorAll('video[id^="mkplayer"]');

  elements.forEach((element) => {
    element.play();
  });
};

const getFormattedDate = (date) => {
  const separatedDate = date.split("T")[0].split("-");
  return `${separatedDate[1]}/${separatedDate[2]}/${separatedDate[0]}`;
};

const Cards = (props) => {
  const { setState } = useContext(HistoryContext);
  const dispatch = useDispatch();
  const history = useHistory();
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedCardArch, setSelectedCardArch] = useState(null);
  const { selectedMenuItem } = useSelector((state) => state.nav);
  const { width } = useWindowSize();
  const [copiedCard, setCopiedCard] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [clicked, setClicked] = useState(false);
  const [diagramType, setDiagramType] = useState("reference");

  // State for handling image zoom functionality
  const [imageScale, setImageScale] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isImageDragging, setIsImageDragging] = useState(false);
  const [imageDragStart, setImageDragStart] = useState({ x: 0, y: 0 });
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);

  // Image zoom functions
  const handleImageZoomIn = () => {
    setImageScale((prev) => Math.min(prev + 0.2, 3));
  };

  const handleImageZoomOut = () => {
    setImageScale((prev) => Math.max(prev - 0.2, 0.5));
  };

  const handleImageResetZoom = () => {
    setImageScale(1);
    setImagePosition({ x: 0, y: 0 });
  };

  // Mouse event handlers for image panning
  const handleImageMouseDown = (e) => {
    if (e.button === 0) {
      // Left click
      setIsImageDragging(true);
      setImageDragStart({
        x: e.clientX - imagePosition.x,
        y: e.clientY - imagePosition.y,
      });
      e.preventDefault();
    }
  };

  const handleImageMouseMove = (e) => {
    if (isImageDragging) {
      setImagePosition({
        x: e.clientX - imageDragStart.x,
        y: e.clientY - imageDragStart.y,
      });
    }
  };

  const handleImageMouseUp = (e) => {
    if (e.button === 0) {
      setIsImageDragging(false);
    }
  };

  const handleImageMouseLeave = () => {
    setIsImageDragging(false);
  };

  // Touch event handlers for mobile image panning
  const handleImageTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsImageDragging(true);
      setImageDragStart({
        x: e.touches[0].clientX - imagePosition.x,
        y: e.touches[0].clientY - imagePosition.y,
      });
    }
  };

  const handleImageTouchMove = (e) => {
    if (isImageDragging && e.touches.length === 1) {
      setImagePosition({
        x: e.touches[0].clientX - imageDragStart.x,
        y: e.touches[0].clientY - imageDragStart.y,
      });
      e.preventDefault();
    }
  };

  const handleImageTouchEnd = () => {
    setIsImageDragging(false);
  };

  const copyToClipboard = (demoId, link) => {
    const shortLink = API.replace("/api", "") + link;
    navigator.clipboard
      .writeText(shortLink)
      .then(() => {
        setCopiedCard(demoId);
        setTimeout(() => setCopiedCard(null), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy the text: ", err);
      });
  };
  const handleClick = (demo) => {
    copyToClipboard(demo.ids, demo?.shortLink);
    setClicked(true);
  };

  useEffect(() => {
    if (clicked) {
      const timer = setTimeout(() => {
        setClicked(false);
      }, 3000); // 3 seconds

      return () => clearTimeout(timer); // Cleanup the timer when the component unmounts or updates
    }
  }, [clicked]);

  // Reset selected card when industry changes
  useEffect(() => {
    setSelectedCardArch(null);
    setSelectedCard(null);
  }, [selectedMenuItem]);

  // Reset zoom and position when diagram type changes
  useEffect(() => {
    setImageScale(1);
    setImagePosition({ x: 0, y: 0 });
  }, [diagramType]);

  function createCardStructure(cards, columnCount) {
    const columns = Array.from({ length: columnCount }, () => []);
    let columnIndex = 0;
    for (let i = 0; i < cards.length; i++) {
      columns[columnIndex].push(cards[i]);

      columnIndex = (columnIndex + 1) % columnCount;
      handleMouseOver();
    }
    // console.log("columns", columns, selectedMenuItem);

    return columns.map((column, columnIndex) => (
      <div
        className={`${styles.col} ${!column?.length && styles.chatBotCol} col`}
        key={`col-${columnIndex}`}
      >
        {column?.length > 0
          ? column?.map((demo) => (
            <div
              className={`${styles["demo-item"]}
              ${selectedCard === demo.ids && styles.expanded}`}
              key={demo.ids}
            >
              <div className={styles["demo-item-content"]}>
                <div className={styles.media}>
                  {!demo?.hideVideo && demo?.previewVideo ? (
                    <>
                      <Video
                        hidden={false}
                        id={demo?.id}
                        src={demo.previewVideo}
                        hoveredCard={hoveredCard}
                        autoPlay={true}
                      />
                    </>
                  ) : demo?.mediaLink ? (
                    <img src={demo.mediaLink} alt={demo?.title} />
                  ) : (
                    <></>
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    gap: 8,
                  }}
                >
                  <div>
                    <div className={styles.header}>
                      {demo?.launchDate && (
                        <p className={styles.date}>
                          {getFormattedDate(demo.launchDate)}
                        </p>
                      )}
                      <p
                        className={styles.title}
                        style={{ cursor: "pointer" }}
                        // onClick={() => {
                        //   setSelectedCardArch(
                        //     selectedCard === demo.ids ? null : demo.id
                        //   );
                        // }}
                        onClick={() => {
                          if (demo?.id && getDiagram(demo.id)) {
                            setSelectedCardArch(
                              selectedCard === demo.ids ? null : demo.id
                            );
                          }
                        }}
                      >
                        {demo?.title}
                      </p>
                    </div>
                    <div className={styles.content}>
                      <div
                        className={`${styles.description} 
                        ${selectedCard !== demo.ids &&
                          styles.ellipsisDescription
                          }
                        `}
                      >
                        {demo?.description}
                      </div>
                      <div className={styles.readMoreClickCopy}>
                        <div
                          onClick={() =>
                            setSelectedCard(
                              selectedCard === demo.ids ? null : demo.ids
                            )
                          }
                          className={styles.viewMore}
                        >
                          Read {selectedCard === demo.ids ? "Less" : "More"}
                        </div>
                        {demo?.shortLink && (
                          <button
                            style={
                              copiedCard === demo.ids
                                ? {
                                  backgroundColor: clicked
                                    ? "#013164"
                                    : "white",
                                  border: "1px solid #013164",
                                  color: clicked ? "white" : "#013164",
                                }
                                : {
                                  backgroundColor: "white",
                                  border: "1px solid #013164",
                                  color: "#013164",
                                }
                            }
                            className={styles.copyButton}
                            onClick={() => handleClick(demo)}
                          >
                            {copiedCard === demo.ids ? (
                              "Link Copied!"
                            ) : (
                              <CopyButton />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Show Architecture and WDS links only for Solution Play items */}
                  {(selectedMenuItem?.keyPath?.includes("1A") ||
                    selectedMenuItem?.keyPath?.includes("2A") ||
                    selectedMenuItem?.keyPath?.includes("3A") ||
                    selectedMenuItem?.keyPath?.includes("Telecom")) && (
                      <div className={styles.footer}>
                        <div className={styles.links}>
                          <button
                            title="Architecture"
                            onClick={() => {
                              // Open the same view as clicking on the title
                              setSelectedCardArch(
                                selectedCard === demo.ids ? null : demo.id
                              );
                            }}
                            className={styles.diagramButton}
                          >
                            Architecture
                          </button>
                          <span className={styles.separator}>|</span>
                          {selectedMenuItem?.keyPath?.includes("1A") && (
                            <>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT7XINNIGWDUWFBI2N54TG6TYY3Q?web=1&share=EfdDWoNYdLFCjTe8mb08Y3ABwolLPKgq-5cPartyTTSL5A&ring=preview",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Demo Arch...
                              </button>
                              <span className={styles.separator}>|</span>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ER2pQvRbhgxBpdTNP-qr57gBf3HgWvO5LkFBAfwy5PVGgg?e=ARJjhV",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Template
                              </button>
                            </>
                          )}
                          {selectedMenuItem?.keyPath?.includes("2A") && (
                            <>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWTYJAYVDM3JO6NF2D57JYUBYFAVY?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&OR=Teams-HL&CT=1754378844508&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNTA3MDMxODgwOSIsIkhhc0ZlZGVyYXRlZFVzZXIiOmZhbHNlfQ%3D%3D&share=EQkGKjZtLvNLoffpxQOCgrgBEzzFKHSeBDE8zGdvCEomWA&ct=1754378844508&or=Teams-HL&ring=preview",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Demo Arch...
                              </button>
                              <span className={styles.separator}>|</span>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/EdBs1xNuOUREupEAaQ7hUogBzDNSX5Jwwwm4iNMYfqTwmg?e=NVNMP8",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Template
                              </button>
                            </>
                          )}
                          {selectedMenuItem?.keyPath?.includes("3A") && (
                            <>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT56MVCVWEXHXNEJ7QBM3KYLRK55?web=1&ring=preview",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Demo Arch...
                              </button>
                              <span className={styles.separator}>|</span>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT2HKSVBXD722VE2IZ4NA6YOYTWF?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&LOF=1&CID=8ba4baa1-70e3-5000-b536-645eebcf46b1&cidOR=SPO&ring=preview",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Template
                              </button>
                            </>
                          )}
                          {selectedMenuItem?.keyPath?.includes("Telecom") && (
                            <>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT2HKSVBXD722VE2IZ4NA6YOYTWF?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&LOF=1&CID=8ba4baa1-70e3-5000-b536-645eebcf46b1&cidOR=SPO&ring=preview",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Template
                              </button>
                              <span className={styles.separator}>|</span>
                              <button
                                onClick={() =>
                                  window.open(
                                    "https://whiteboard.cloud.microsoft.me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT56MVCVWEXHXNEJ7QBM3KYLRK55?web=1&ring=preview",
                                    "_blank"
                                  )
                                }
                                className={styles.diagramButton}
                              >
                                Whiteboard Demo Arch...
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                </div>
              </div>
            </div>
          ))
          : columns?.length - 1 === columnIndex && (
            <>
              {/* {messages?.length > 0 && isChatOpen && (
                  <div className={styles['chatbot-wrapper']}>
                    <ChatBot
                      messages={messages}
                      setMessages={setMessages}
                      selectedMenu={selectedMenuItem?.keyPath?.slice(-1)?.[0]}
                      questions={
                        selectedMenuItem?.keyPath?.slice(-1)?.[0] === 'shorts'
                          ? QUESTIONS_FOR_SHORTS
                          : selectedMenuItem?.keyPath?.slice(-1)?.[0] === 'tv'
                          ? QUESTIONS_FOR_VIDEOS
                          : QUESTIONS_FOR_DEMOS
                      }
                    />
                  </div>
                )} */}
            </>
          )}
      </div>
    ));
  }

  useEffect(() => {
    if (props?.state) setState(props?.state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    if (!selectedMenuItem) {
      dispatch(setIsChatOpen(false));
    }
    setHoveredCard(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  // Helper function to get diagram based on demo ID or sidebar key
  const getDiagram = (idOrKey) => {
    const diagramMap = {
      144: {
        variants: {
          reference: {
            label: "Whiteboard Design Reference Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/AIApps_HeroWhiteboardTemplate.png",
          },
          simplified: {
            label: "High-level Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/azure_hero_demo_1A.png",
          },
        },
      },
      145: {
        variants: {
          reference: {
            label: "Whiteboard Design Reference Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/MigrateModernizeYourEstateWDSDemoArchitecture.png",
          },
          simplified: {
            label: "High-level Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/architecture.png",
          },
        },
      },
      146: {
        variants: {
          reference: {
            label: "Whiteboard Design Reference Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Unify-Your-Data-Platform-Hero-Demo-Architecture.png",
          },
          simplified: {
            label: "High-level Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Slide1.jpg",
          },
          detailed: {
            label: "Detailed Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Slide2.jpg",
          },
        },
      },
      // Map by sidebar menu keys for fallback
      "1A": {
        variants: {
          reference: {
            label: "Whiteboard Design Reference Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/AIApps_HeroWhiteboardTemplate.png",
          },
          simplified: {
            label: "High-level Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/azure_hero_demo_1A.png",
          },
        },
      },
      "3A": {
        variants: {
          reference: {
            label: "Whiteboard Design Reference Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/MigrateModernizeYourEstateWDSDemoArchitecture.png",
          },
          simplified: {
            label: "High-level Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/architecture.png",
          },
        },
      },
      "2A": {
        variants: {
          reference: {
            label: "Whiteboard Design Reference Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Unify-Your-Data-Platform-Hero-Demo-Architecture.png",
          },
          simplified: {
            label: "High-level Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/AHD_Simplified_Arch.png",
          },
          detailed: {
            label: "Detailed Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Slide2.jpg",
          },
        },
      },
      118: {
        variants: {
          reference: {
            label: "Telco Demo Feature Agentic AI Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/agentContactCenter1.png",
          },
          simplified: {
            label: "Telco Demo Featuring Microsoft Fabric & Azure AI Arch...",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/IEPVo1V5.png",
          },
          // detailed: {
          //   label: "Detailed Arch...",
          //   url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Slide2.jpg",
          // },
        },
        // simplified:
        //   "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/AHD_Simplified_Arch.png",
        // detailed:
        //   "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Slide2.jpg",
      },

      121: {
        variants: {
          reference: {
            label: "Simplified",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/archDiagramProdV1.png",
          },
        },
      },
      111: {
        variants: {
          reference: {
            label: "Simplified",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/Retail_Strategy_O1P.png",
          },
        },
      },
      76: {
        variants: {
          reference: {
            label: "Simplified",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/fabric_2_current_state.png",
          },
        },
      },
      82: {
        variants: {
          reference: {
            label: "Simplified",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/fab_db_2_current_arch_diagram.png",
          },
        },
      },
      85: {
        variants: {
          reference: {
            label: "Simplified",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/RetailsStrategyVirtualAdvisorArc4o.png",
          },
        },
      },
      42: {
        variants: {
          reference: {
            label: "Simplified",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/fab_db_2_current_arch_diagram.png",
          },
        },
      },
      110: {
        variants: {
          simplified: {
            label: "Architecture Diagram: GPT-4o",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/IEPV4oV5.png",
          },
          detailed: {
            label: "Architecture Diagram: o1-preview",
            url: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/IEPVo1V5.png",
          },
        },
        // simplified: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/IEPV4oV5.png",
        // detailed: "https://sttechexperiencesassets.blob.core.windows.net/whiteboard/IEPVo1V5.png",
      },
    };

    return diagramMap[idOrKey] || null;
  };

  const diagramData = getDiagram(selectedCardArch);

  // console.log("diagramData", diagramData, selectedCardArch);

  // Check if we should show architecture by default for solution play items (1A, 2A, 3A)
  // This effect automatically displays the architecture diagram when in solution play sections
  // It sets the selectedCardArch to the first demo's ID in the data array
  useEffect(() => {
    if (
      selectedMenuItem?.keyPath?.includes("1A") ||
      selectedMenuItem?.keyPath?.includes("2A") ||
      selectedMenuItem?.keyPath?.includes("3A") ||
      selectedMenuItem?.keyPath?.includes("Telecom")
    ) {
      // Find the first demo in the data to show its architecture
      // This will display the architecture diagram by default instead of the cards grid
      if (props?.data && props?.data.length > 0 && !selectedCardArch) {
        setSelectedCardArch(props.data[0].id);
      }
    }
    // If you want to disable auto-showing architecture diagrams, comment out the content of this useEffect
  }, [selectedMenuItem, props?.data, selectedCardArch]);

  // console.log("selectedMenuItem", selectedMenuItem, selectedMenuItem?.keyPath);

  return (
    <>

     {selectedMenuItem?.keyPath?.includes("Telecom") && (
        <div className={styles.archLinks}>
          <div className={styles.archButtonsContainer}>
            {diagramData &&
              diagramData.variants &&
              Object.keys(diagramData.variants).length > 0 &&
              Object.entries(diagramData.variants).map(([key, { label }]) => (
                <button
                  key={key}
                  onClick={() => setDiagramType(key)}
                  className={`${styles.diagramButton} ${diagramType === key ? styles.diagramButtonActive : ""
                    }`}
                >
                  {label}
                </button>
              ))}
          </div>
        </div>
      )}


            {selectedMenuItem?.keyPath?.includes("3A") && (
        <div className={styles.archLinks}>
          <div className={styles.archButtonsContainer}>
            {diagramData &&
              diagramData.variants &&
              Object.keys(diagramData.variants).length > 0 &&
              Object.entries(diagramData.variants).map(([key, { label }]) => (
                <button
                  key={key}
                  onClick={() => setDiagramType(key)}
                  className={`${styles.diagramButton} ${diagramType === key ? styles.diagramButtonActive : ""
                    }`}
                >
                  {label}
                </button>
              ))}
            <button
              onClick={() =>
                window.open(
                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT56MVCVWEXHXNEJ7QBM3KYLRK55?web=1&ring=preview",
                  "_blank"
                )
              }
              className={styles.diagramButton}
            >
              Whiteboard Demo Arch...
            </button>
            <button
              onClick={() =>
                window.open(
                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT2HKSVBXD722VE2IZ4NA6YOYTWF?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&LOF=1&CID=8ba4baa1-70e3-5000-b536-645eebcf46b1&cidOR=SPO&ring=preview",
                  "_blank"
                )
              }
              className={styles.diagramButton}
            >
              Whiteboard Template
            </button>
          </div>

          {/* Home icon on the right side of the architecture buttons */}
          <div
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              marginLeft: "12px", // Add some gap from the buttons
            }}
          >
            <div
              onClick={() => {
                // Reset all state to go back to main view
                setSelectedCardArch(null);
                setSelectedCard(null);
                setDiagramType("reference");
                // Navigate to home page and set the selected menu item
                history.push("/home");
                dispatch(setSelectedMenuItem({
                  key: "home",
                  keyPath: ["home", "dream-demos"]
                }));
              }}
            >
              <AzureHomeIcon />
            </div>
            <Help demoName={selectedMenuItem || "Solution Play"} />
          </div>
        </div>
      )}

    <div className={styles["container"]} style={{ position: "relative" }} >
      {/* Architecture links positioned at top-right corner */}
      {selectedMenuItem?.keyPath?.includes("1A") && (
        <div className={styles.archLinks}>
          <div className={styles.archButtonsContainer}>
            {diagramData &&
              diagramData.variants &&
              Object.keys(diagramData.variants).length > 0 &&
              Object.entries(diagramData.variants).map(([key, { label }]) => (
                <button
                  key={key}
                  onClick={() => setDiagramType(key)}
                  className={`${styles.diagramButton} ${diagramType === key ? styles.diagramButtonActive : ""
                    }`}
                >
                  {label}
                </button>
              ))}
            <button
              onClick={() =>
                window.open(
                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT7XINNIGWDUWFBI2N54TG6TYY3Q?web=1&share=EfdDWoNYdLFCjTe8mb08Y3ABwolLPKgq-5cPartyTTSL5A&ring=preview",
                  "_blank"
                )
              }
              className={styles.diagramButton}
            >
              Whiteboard Demo Arch...
            </button>
            <button
              onClick={() =>
                window.open(
                  "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-mithiyadav_microsoft_com/ER2pQvRbhgxBpdTNP-qr57gBf3HgWvO5LkFBAfwy5PVGgg?e=ARJjhV",
                  "_blank"
                )
              }
              className={styles.diagramButton}
            >
              Whiteboard Template
            </button>
          </div>

          {/* Home icon on the right side of the architecture buttons */}
          <div
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              marginLeft: "12px", // Add some gap from the buttons
            }}
          >
            <div
              onClick={() => {
                // Reset all state to go back to main view
                setSelectedCardArch(null);
                setSelectedCard(null);
                setDiagramType("reference");
                // Navigate to home page and set the selected menu item
                history.push("/home");
                dispatch(setSelectedMenuItem({
                  key: "home",
                  keyPath: ["home", "dream-demos"]
                }));
              }}
            >
              <AzureHomeIcon />
            </div>
            <Help demoName={selectedMenuItem || "Solution Play"} />
          </div>
        </div>
      )}
      {selectedMenuItem?.keyPath?.includes("2A") && (
        <div className={styles.archLinks}>
          <div className={styles.archButtonsContainer}>
            {diagramData &&
              diagramData.variants &&
              Object.keys(diagramData.variants).length > 0 &&
              Object.entries(diagramData.variants).map(([key, { label }]) => (
                <button
                  key={key}
                  onClick={() => setDiagramType(key)}
                  className={`${styles.diagramButton} ${diagramType === key ? styles.diagramButtonActive : ""
                    }`}
                >
                  {label}
                </button>
              ))}
            <button
              onClick={() =>
                window.open(
                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWTYJAYVDM3JO6NF2D57JYUBYFAVY?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&OR=Teams-HL&CT=1754378844508&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNTA3MDMxODgwOSIsIkhhc0ZlZGVyYXRlZFVzZXIiOmZhbHNlfQ%3D%3D&share=EQkGKjZtLvNLoffpxQOCgrgBEzzFKHSeBDE8zGdvCEomWA&ct=1754378844508&or=Teams-HL&ring=preview",
                  "_blank"
                )
              }
              className={styles.diagramButton}
            >
              Whiteboard Demo Arch...
            </button>
            <button
              onClick={() =>
                window.open(
                  "https://whiteboard.cloud.microsoft/me/whiteboards/p/c3BvOmh0dHBzOi8vbWljcm9zb2Z0YXBjLW15LnNoYXJlcG9pbnQuY29tL3BlcnNvbmFsL3YtbWl0aGl5YWRhdl9taWNyb3NvZnRfY29t/b!ai191mwolUWXa0TVfbMw7nD7AKLHYJ9DqUYu0sewtqe4mu9AcM-JQ7R_2glsvu9G/01Z5EFWT2HKSVBXD722VE2IZ4NA6YOYTWF?isSPOFile=1&ovuser=72f988bf-86f1-41af-91ab-2d7cd011db47%2Crohit_dhande%40salespointinc.com&LOF=1&CID=8ba4baa1-70e3-5000-b536-645eebcf46b1&cidOR=SPO&ring=preview",
                  "_blank"
                )
              }
              className={styles.diagramButton}
            >
              Whiteboard Template
            </button>
          </div>

          {/* Home icon on the right side of the architecture buttons */}
          <div
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              marginLeft: "12px", // Add some gap from the buttons
            }}
          >
            <div
              onClick={() => {
                // Reset all state to go back to main view
                setSelectedCardArch(null);
                setSelectedCard(null);
                setDiagramType("reference");
                // Navigate to home page and set the selected menu item
                history.push("/home");
                dispatch(setSelectedMenuItem({
                  key: "home",
                  keyPath: ["home", "dream-demos"]
                }));
              }}
            >
              <AzureHomeIcon />
            </div>
            <Help demoName={selectedMenuItem || "Solution Play"} />
          </div>
        </div>
      )}
      <div className={styles["carousel-wrapper"]}
      
      >
        <div className={styles.gridContainer}>
          {selectedCardArch !== null ||
            selectedMenuItem?.keyPath?.includes("1A") ||
            selectedMenuItem?.keyPath?.includes("2A") ||
            selectedMenuItem?.keyPath?.includes("3A") ||
            selectedMenuItem?.keyPath?.includes("Telecom") ? (
            // Selected card view - This shows the architecture diagram
            <div>
              {diagramData && Object.keys(diagramData).length > 0 ? (
                <>
                  {diagramData.variants?.[diagramType]?.url ? (
                    <div
                      ref={imageContainerRef}
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "calc(100vh - 150px)",
                        overflow: "hidden",
                        backgroundColor: "aliceblue",
                      }}
                    >
                      <img
                        ref={imageRef}
                        src={diagramData.variants[diagramType].url}
                        alt={diagramData.variants[diagramType].label}
                        style={{
                          transform: `translate(-50%, -50%) scale(${imageScale}) translate(${imagePosition.x / imageScale
                            }px, ${imagePosition.y / imageScale}px)`,
                          transition: isImageDragging
                            ? "none"
                            : "transform 0.2s ease",
                          width: "100%",
                          height: "auto",
                          objectFit: "contain",
                          cursor: isImageDragging ? "grabbing" : "grab",
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                        }}
                        onMouseDown={handleImageMouseDown}
                        onMouseMove={handleImageMouseMove}
                        onMouseUp={handleImageMouseUp}
                        onMouseLeave={handleImageMouseLeave}
                        onTouchStart={handleImageTouchStart}
                        onTouchMove={handleImageTouchMove}
                        onTouchEnd={handleImageTouchEnd}
                      />

                      {/* Zoom controls */}
                      <div className={styles.zoomControls}>
                        <button
                          className={styles.zoomButton}
                          onClick={handleImageZoomIn}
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
                          onClick={handleImageZoomOut}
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
                          onClick={handleImageResetZoom}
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
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: "20px",
                        textAlign: "center",
                        color: "#666",
                        fontSize: "16px",
                        fontStyle: "italic",
                      }}
                    >
                      No diagram found for this demo
                    </div>
                  )}
                </>
              ) : (
                <div
                  style={{
                    padding: "20px",
                    textAlign: "center",
                    color: "#666",
                    fontSize: "16px",
                    fontStyle: "italic",
                  }}
                >
                  No diagram data available
                </div>
              )}

              {/* 
                LEGACY DIAGRAM DISPLAY CODE (COMMENTED OUT)
                This is the old way of displaying diagrams
                Uncomment if you want to revert to the previous implementation
              */}
              {/* {getDiagram(selectedCardArch) ? (
                <img
                  src={getDiagram(selectedCardArch)[diagramType]}
                  // alt={`Diagram for card ${selectedCardArch} (${diagramType})`}
                  style={{ maxWidth: "100%", height: "auto" }}
                />
              ) : (
                <div>No diagram found for ID: {selectedCardArch}</div>
              )} */}
            </div>
          ) : (
            <>
              {/* Added AzureHomeIcon and Help components at top right */}

              <div className={styles.gridContainer}>
                {/* GRID CONTAINER SECTION:
                  This section is conditionally rendered to ONLY show cards when NOT in solution play sections (1A, 2A, 3A)
                  
                  TO REVERT AND SHOW CARDS IN ALL SECTIONS:
                  1. Remove the conditional check that's hiding cards in solution play sections
                  2. Change this code to: createCardStructure(props?.data.map((d, ids) => ({ ...d, ids })), width > 1550 ? 5 : 4)
                  
                  TO COMPLETELY DISABLE SHOWING CARDS:
                  - Just leave this commented out as is
               */}
                {!(
                  selectedMenuItem?.keyPath?.includes("1A") ||
                  selectedMenuItem?.keyPath?.includes("2A") ||
                  selectedMenuItem?.keyPath?.includes("3A") ||
                  selectedMenuItem?.keyPath?.includes("Telecom")
                ) &&
                  createCardStructure(
                    props?.data.map((d, ids) => ({ ...d, ids })),
                    width > 1550 ? 5 : 4
                  )}
              </div>
            </>
            // </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
};

export default Cards;
