import { useEffect, useContext, useState, useRef } from "react";
// local imports
import { AuthContext } from "../../context/authContext";
import "./Megamap.scss";
import { DemosContext } from "../../context/demosContext";
import { HistoryContext } from "../../context/historyContext";
import ChatIcon from "../../assets/images/chat_bot.png";
import LoadingRing from "../../components/Loading/components/LoadingRing";
import { ChatBot } from "../../components/ChatBot";
import Cards from "./components/Cards";
import Videos from "./components/Videos";
import { Emails } from "./components/Emails";
import Shorts from "./components/Shorts";
import { BreadCrumb } from "./components/BreadCrumb";
import ContactUs from "../ContactUs";
import { getFormattedDPoCs, getFormattedDemos } from "../../util/convertDemos";
import { AUTHORS } from "../../slices/demo";
import { useDispatch, useSelector } from "react-redux";
import styles from "../Megamap/components/Cards/Cards.module.scss";
import {
  setIsChatOpen,
  setFilteredDemos,
  setFilteredVideos,
  setFilteredShorts,
  setSelectedMenuItem,
} from "../../slices";
import StreamCard from "./components/StreamCard";
import LabDemoCards from "./components/LabDemoCards";
import { LandingPage } from "../../components/LandingPage";
import { TechExcelView } from "../../components/TechExcelView";
import WhiteboardResources from "../../components/WhiteboardResources";
import ManufacturingValueChain from "../../components/ManufacturingValueChain";
import FSIValueChain from "../../components/FSIValueChain";
import ChatBotNew from "../../components/ChatBotNew";
import AzureHomeIcon from "../../assets/AzureHomeIcon";
import Help from "../../components/LandingPage/Help";

const {
  QUESTIONS_FOR_DEMOS,
  QUESTIONS_FOR_VIDEOS,
  QUESTIONS_FOR_SHORTS,
  FABRIC_DPOC_ID,
  OPENAI_DPOC_ID,
  EDUCATION_DEMO_ID,
  PURVIEW_DEMO_ID,
  COSMOS_DEMO_ID,
  AI_WINS_DEMO_ID,
  HERO_DEMO_ID1A,
  HERO_DEMO_ID1B,
  HERO_DEMO_ID2A,
  HERO_DEMO_ID3A,
  HERO_DEMO_IDL1A,
  HERO_DEMO_IDL1B,
  HERO_DEMO_ID,
  // Add industry demo IDs
  RETAIL_DEMO_ID,
  FINANCIAL_DEMO_ID,
  HEALTHCARE_DEMO_ID,
  TELECOM_DEMO_ID,
  SUSTAINABILITY_DEMO_ID,
  MANUFACTURING_DEMO_ID,
  PUBLIC_SECTOR_DEMO_ID,
  EDUCATION_INDUSTRY_DEMO_ID,
  MEDIA_DEMO_ID,
} = window.config;

const Megamap = (props) => {
  const { trackMegamapLoad } = useContext(AuthContext);
  const { userDetails } = useSelector((state) => state.user || {});
  const { getFavoriteDemos, getLikedDemos, getTaggedDemos } =
    useContext(DemosContext);
  const {
    favoriteDemos,
    filteredDemos,
    likedDemos,
    filteredDemosLoading,
    filteredShortsLoading,
    isChatOpen,
    productDemos,
    shortNSweetDemos,
    pocDemos,
    loadingData,
    searchTerm,
    demos,
    industries,
    loadedData,
    videos,
    demoLabs,
    eventsKit,
  } = useSelector((state) => state.demo || {});

  // console.log('filteredDemos', favoriteDemos);

  const { technologies, selectedIndustries, demoType } = useSelector(
    (state) => state.filter,
  );
  const { messages, setMessages } = useContext(DemosContext);

  let [filtered, setFiltered] = useState(null);
  const dispatch = useDispatch();
  const { selectedMenuItem, displaySubmenu } = useSelector(
    (state) => state.nav,
  );
  const [wasTracked, setWasTracked] = useState(false);
  const { setState } = useContext(HistoryContext);

  
  const getMFDemos = () => {
    return [
      ...((productDemos ?? [])?.filter(
        (p) => p.product === "Microsoft Fabric" || p.id == PURVIEW_DEMO_ID,
      ) ?? []),
      ...(getFormattedDPoCs(
        pocDemos?.filter((d) => FABRIC_DPOC_ID.includes(d.id)),
      ) ?? []),
      ...(getFormattedDemos(
        (demos ?? [])?.filter((d) => d.id === EDUCATION_DEMO_ID),
      ) ?? []),
    ];
  };
  const getHeroDemos = () => {
    // console.log(productDemos, "product demis");

    return [
      ...(productDemos?.filter((p) => HERO_DEMO_ID.includes(p.id)) ?? []),
    ];
  };
  const getCosmosDemos = () => {
    return [...(productDemos?.filter((p) => p.id === COSMOS_DEMO_ID) ?? [])];
  };

  const getAIDesignWinsDemos = () => {
    return [
      ...(productDemos?.filter((p) => AI_WINS_DEMO_ID.includes(p.id)) ?? []),
    ];
  };
  const getHeroDemos1A = () => {
    return [
      ...(productDemos?.filter((p) => HERO_DEMO_ID1A.includes(p.id)) ?? []),
    ];
  };
  const getHeroDemos1B = () => {
    return [
      ...(productDemos?.filter((p) => HERO_DEMO_ID1B.includes(p.id)) ?? []),
    ];
  };
  const getHeroDemos2A = () => {
    return [
      ...(productDemos?.filter((p) => HERO_DEMO_ID2A.includes(p.id)) ?? []),
    ];
  };
  const getHeroDemos3A = () => {
    return [
      ...(productDemos?.filter((p) => HERO_DEMO_ID3A.includes(p.id)) ?? []),
    ];
  };
  const getHeroDemosLA300 = () => {
    return [
      ...(productDemos?.filter((p) => HERO_DEMO_IDL1A.includes(p.id)) ?? []),
    ];
  };
  const getHeroDemosLB300 = () => {
    return [
      ...(productDemos?.filter((p) => HERO_DEMO_IDL1B.includes(p.id)) ?? []),
    ];
  };

  // Industry-specific demo helper functions
  const getRetailDemos = () => {
    const retailIndustryDemos =
      getFormattedDemos(
        (demos ?? [])?.filter((d) => RETAIL_DEMO_ID.includes(d.id)),
      ) ?? [];

    // Debug logging
    // console.log(
    //   `Retail filtering - Industry demos only: ${
    //     retailIndustryDemos.length
    //   } (IDs: ${RETAIL_DEMO_ID.join(", ")})`,
    // );

    return retailIndustryDemos;
  };

  const getFinancialDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => FINANCIAL_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };

  const getHealthcareDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => HEALTHCARE_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };

  const getTelecomDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => TELECOM_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };

  const getSustainabilityDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => SUSTAINABILITY_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };

  const getManufacturingDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => MANUFACTURING_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };

  const getPublicSectorDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => PUBLIC_SECTOR_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };

  const getEducationDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => EDUCATION_INDUSTRY_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };

  const getMediaDemos = () => {
    return (
      getFormattedDemos(
        (demos ?? [])?.filter((d) => MEDIA_DEMO_ID.includes(d.id)),
      ) ?? []
    );
  };


  useEffect(() => {
    loadedData && getFavoriteDemos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedData, demos, pocDemos, productDemos]);

  useEffect(() => {
    !loadingData && getLikedDemos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadingData]);
  useEffect(() => {
    dispatch(setFilteredDemos(null));
    dispatch(setFilteredVideos(null));
    dispatch(setFilteredShorts(null));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displaySubmenu, selectedMenuItem]);

  useEffect(() => {
    if (!wasTracked && userDetails?.userName) {
      trackMegamapLoad();
      setWasTracked(true);
    }
  }, [wasTracked, trackMegamapLoad, userDetails]);

  useEffect(() => {
    if (props?.state) setState(props?.state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    setMessages([
      {
        author: AUTHORS[0],
        suggestedActions:
          selectedMenuItem?.keyPath?.slice(-1)?.[0] === "shorts"
            ? QUESTIONS_FOR_SHORTS.map((d) => ({
                type: "reply",
                value: d,
              }))
            : selectedMenuItem?.keyPath?.slice(-1)?.[0] === "tv"
              ? QUESTIONS_FOR_VIDEOS.map((d) => ({
                  type: "reply",
                  value: d,
                }))
              : QUESTIONS_FOR_DEMOS.map((d) => ({
                  type: "reply",
                  value: d,
                })),
        text: "Hello, I am Ryan - your DREAM Whiteboard Copilot. How can I help you?",
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem]);

  useEffect(() => {
    if (props?.state?.menu) {
      dispatch(
        setSelectedMenuItem({
          key: props?.state?.menu,
          keyPath: [props?.state?.menu, "dream-demos"],
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props?.state]);

  useEffect(() => {
    if (props?.state?.menuId && props?.state?.productTitle) {
      dispatch(
        setSelectedMenuItem({
          key: props?.state?.productTitle,
          keyPath: [
            props?.state?.productTitle?.trim(),
            props?.state?.subMenuId?.trim(),
            props?.state?.menuId?.trim(),
            "dream-demos",
          ],
        }),
      );
    }
  }, [props?.state?.menuId, props?.state?.productTitle]);
  const hasRunOnce = useRef(false);
  const url = window.location.href.toLowerCase();
  useEffect(() => {
    if (!hasRunOnce.current && demoLabs?.length > 0) {
      const urlToIdMap = {
        sqldatabaseworkshop: 6,
        mordernanalytics: 4,
        fabricdatafactory: 5,
        analyticsmidp: 2,
        modernizeyourdata: 7,
      };

      const matchedKey = Object.keys(urlToIdMap).find((key) =>
        url.includes(key),
      );

      if (matchedKey) {
        const idToFilter = urlToIdMap[matchedKey];
        const filtered = demoLabs.filter((item) => item.id === idToFilter);
        setFiltered(filtered);
        hasRunOnce.current = true;
      }
    }
  }, [url, filtered]);
  useEffect(() => {
    if (props?.state?.open && props?.state?.openwhich) {
      if (props?.state?.openwhich === "industry") {
        dispatch(
          setSelectedMenuItem({
            key: props?.state?.open,
            keyPath: [
              props?.state?.open,
              props?.state?.openwhich,
              "dream-demos",
            ],
          }),
        );
      } else {
        dispatch(
          setSelectedMenuItem({
            key: props?.state?.open,
            keyPath: [props?.state?.open, props?.state?.openwhich, "pocs"],
          }),
        );
      }
    }
  }, [props?.state?.open, props?.state?.openwhich]);

  const getAzureOpenAIDemos = () => {
    const array = [
      ...(getFormattedDPoCs(
        pocDemos?.filter((d) => d.id === OPENAI_DPOC_ID && !d.isHidden),
      ) ?? []),
      ...(productDemos?.filter((p) => p.product === "Azure OpenAI Service") ??
        []),
    ];

    // Move the first element to the 4th place
    const movedElement = array.shift(); // Remove the first element
    const newArray = [
      ...array.slice(0, 3), // Elements before the 4th place
      movedElement, // Moved element at the 4th place
      ...array.slice(3), // Elements from the 4th place onwards
    ];

    return newArray;
  };

  // Ensure chatbot is open by default on every tab
  useEffect(() => {
    if (!isChatOpen) {
      dispatch(setIsChatOpen(true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem?.key]);

  useEffect(() => {
    if (
      technologies.length > 0 ||
      demoType.length > 0 ||
      selectedIndustries.length > 0
    ) {
      const demos = getTaggedDemos();
      if (demos?.length > 0) dispatch(setFilteredDemos(demos));
      else dispatch(setFilteredDemos([]));
    } else dispatch(setFilteredDemos([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [technologies, demoType, selectedIndustries]);

  let keypath1 = selectedMenuItem?.keyPath?.slice(-1)?.[0];
  let keypath2 = selectedMenuItem?.keyPath?.slice(-2)?.[0];

  // Check if we're on the landing page route with demoId and levelId parameters
  const isLandingPageRoute =
    props?.match?.params?.demoId && props?.match?.params?.levelId;

  return (
    <div
      className="mega_map"
      style={{
        backgroundColor:
          (selectedMenuItem?.keyPath?.slice(-1)?.[0] === "tv" ||
            selectedMenuItem?.keyPath?.slice(-1)?.[0] === "email") &&
          "unset",
      }}
    >
     
      {(filteredDemosLoading || filteredShortsLoading) && !isChatOpen && (
        <div className="demo-loading">
          <LoadingRing />
        </div>
      )}

      {isChatOpen && (
        <div
          className="chatbot-wrapper"
          style={{
            position: "fixed",
            right: "0px",
            bottom: "24px",
            top: "110px",
            width: "400px",
            // zIndex: 99999,
          }}
        >
          <ChatBotNew onClose={() => dispatch(setIsChatOpen(false))} />
        </div>
      )}

      {/* Chatbot Toggle Icon - Shows when chatbot is closed */}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] !== "email" && !isChatOpen && (
        <div
          title="DREAM Demo Copilot"
          className="chatbot-icon"
          onClick={() => dispatch(setIsChatOpen((value) => !value))}
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            width: "56px",
            height: "56px",
            // backgroundColor: "#0078d4",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 99999,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "all 0.3s ease",
          }}
        >
          <img
            src={`https://sttechexperiencesassets.blob.core.windows.net/whiteboard/coraclosed.png`}
            alt="chat_bot_icon"
            style={{ width: "50px", height: "50px", borderRadius: "50%", }}
          />
        </div>
      )}

      {searchTerm &&
        !filteredDemosLoading &&
        Array.isArray(filteredDemos) &&
        !filteredDemos?.length && (
          <div className="no-filtered-demos">No demos found.</div>
        )}
      {(technologies.length > 0 ||
        demoType.length > 0 ||
        selectedIndustries.length > 0) &&
        Array.isArray(filteredDemos) &&
        !filteredDemos?.length && (
          <div className="no-filtered-demos">No demos found.</div>
        )}
      {!technologies.length &&
        !demoType.length &&
        !selectedIndustries.length &&
        !searchTerm &&
        !filteredDemosLoading &&
        !selectedMenuItem &&
        !displaySubmenu &&
        favoriteDemos?.length > 0 &&
        !filteredDemos?.length && <LandingPage />}
      {(selectedMenuItem?.key === "retail" ||
        selectedMenuItem?.key === "healthcare" ||
        selectedMenuItem?.key === "telecom" ||
        selectedMenuItem?.key === "sustainability" ||
        selectedMenuItem?.key === "public sector" ||
        selectedMenuItem?.key === "education" ||
        selectedMenuItem?.key === "media" ||
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "industry" ||
        keypath2 === "industry") &&
        props?.match?.params?.industryName !== "financial-services" &&
        props?.match?.params?.industryName !== "manufacturing" && (

          <>
           {
                
                !(
                  selectedMenuItem?.keyPath?.includes("1A") ||
                  selectedMenuItem?.keyPath?.includes("2A") ||
                  selectedMenuItem?.keyPath?.includes("3A")
                ) && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        padding: "10px",
                        position: "absolute",
                        right: "12px",
                        top: "1px",
                        zIndex: 1000,
                      }}
                    >
                      <div
                        style={{ marginRight: "12px", cursor: "pointer" }}
                        onClick={() => {
                          history.push("/home");
                          dispatch(
                            setSelectedMenuItem({
                              key: "home",
                              keyPath: ["home", "dream-demos"],
                            })
                          );
                        }}
                      >
                        <AzureHomeIcon />
                      </div>
                      <Help demoName={selectedMenuItem || "Solution Play"} />
                    </div>
                  )}

                  <div className="favorite-demos"
           style={{
              width: isChatOpen ? "calc(100% - 420px)" : "100%",
              transition: "width 0.3s ease",
            }}
          >
            {/* <h1>1</h1> */}

            <Cards
              data={
                props?.state?.openId
                  ? getFormattedDemos(
                      industries
                        ?.filter(
                          (i) =>
                            i.name.toLowerCase() ===
                            selectedMenuItem.key.toLowerCase(),
                        )?.[0]
                        ?.demos?.filter((d) => d.id == props?.state?.openId) ??
                        [],
                    )
                  : (() => {
                      // Use industry-specific demo filtering based on selected industry
                      const industryName = selectedMenuItem?.key?.toLowerCase();
                      switch (industryName) {
                        case "retail":
                          return getRetailDemos();
                        case "financial services":
                          return getFinancialDemos();
                        case "healthcare":
                          return getHealthcareDemos();
                        case "telecom":
                          return getTelecomDemos();
                        case "sustainability":
                          return getSustainabilityDemos();
                        case "manufacturing":
                          return getManufacturingDemos();
                        case "public sector":
                          return getPublicSectorDemos();
                        case "education":
                          return getEducationDemos();
                        case "media":
                          return getMediaDemos();
                        default:
                          // Fallback to original logic
                          return getFormattedDemos(
                            industries?.filter(
                              (i) =>
                                i.name.toLowerCase() ===
                                selectedMenuItem.key.toLowerCase(),
                            )?.[0]?.demos ?? [],
                          );
                      }
                    })()
              }
            />
          </div>
          </>
          
        )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "pocs" && (
        <div className="favorite-demos">
             {/* <h1>2</h1> */}
          <Cards
            data={getFormattedDPoCs(
              props?.state?.openId
                ? (industries
                    ?.filter(
                      (i) =>
                        i.name.toLowerCase() ===
                        selectedMenuItem.key.toLowerCase(),
                    )?.[0]
                    ?.pocs?.filter((d) => d.id == props?.state?.openId) ?? [])
                : (industries?.filter(
                    (i) =>
                      i.name.toLowerCase() ===
                      selectedMenuItem.key.toLowerCase(),
                  )?.[0]?.pocs ?? []),
            )}
          />
        </div>
      )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "product" ||
        (keypath2 === "product" && (
          <div className="favorite-demos">
               {/* <h1>3</h1> */}
            <Cards
              data={
                props?.state?.demoIds
                  ? productDemos?.filter((p) =>
                      props?.state?.demoIds.includes(p.id),
                    )
                  : productDemos?.filter(
                      (p) => p.product === selectedMenuItem?.key,
                    )
              }
            />
          </div>
        ))}
      {(keypath1 === "azure-demos" || keypath2 === "azure-demos") && (
        <div className="favorite-demos">
             {/* <h1>4</h1> */}
          <Cards data={getAzureOpenAIDemos()} />
        </div>
      )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "liked-demos" &&
        likedDemos?.length > 0 && (
          <div className="favorite-demos">
               {/* <h1>5</h1> */}
            <Cards data={likedDemos} />
          </div>
        )}
      {(keypath1 === "mf-demos" || keypath2 === "mf-demos") && (
        <div className="favorite-demos">
             {/* <h1>6</h1> */}
          <Cards data={getMFDemos()} />
        </div>
      )}
      {(keypath1 === "Microsoft Fabric Dream Demos" ||
        keypath2 === "Microsoft Fabric Dream Demos") && (
        <div className="favorite-demos">
             {/* <h1>7</h1> */}
          <Cards
            data={getMFDemos().filter(
              (demo) => demo.id === 98 || demo.id === 116,
            )}
          />
        </div>
      )}
      {(keypath1 === "home" || keypath2 === "home") && (
        <div className="favorite-demos">
             {/* <h1>8</h1> */}
          <Cards data={favoriteDemos} />
        </div>
      )}
      {(keypath1 === "cosmos-demos" || keypath2 === "cosmos-demos") && (
        <div className="favorite-demos">
             {/* <h1>9</h1> */}
          <Cards data={getCosmosDemos()} />
        </div>
      )}

      {/* {(keypath1 === 'hero-demos' || keypath2 === 'hero-demos') && (
        <div className="favorite-demos">
          <Cards data={getHeroDemos()} />
        </div>
      )} */}

         {(keypath1 === "hero-demos" ||
        keypath2 === "hero-demos" ||
        isLandingPageRoute) && <LandingPage />}   

      {(keypath1 === "1A" || keypath2 === "1A") && (
        <div className="favorite-demos"
           style={{
              width: isChatOpen ? "calc(100% - 420px)" : "100%",
              transition: "width 0.3s ease",
            }}
        >
             {/* <h1>10</h1> */}
          <Cards data={getHeroDemos1A()} />
        </div>
      )}
      {(keypath1 === "1B" || keypath2 === "1B") && (
        <div className="favorite-demos">
             {/* <h1>11</h1> */}
          <Cards data={getHeroDemos1B()} />
        </div>
      )}
      {(keypath1 === "2A" || keypath2 === "2A") && (
        <div className="favorite-demos"
           style={{
              width: isChatOpen ? "calc(100% - 420px)" : "100%",
              transition: "width 0.3s ease",
            }}
        >
             {/* <h1>12</h1> */}
          <Cards data={getHeroDemos2A()} />
        </div>
      )}
      {(keypath1 === "3A" || keypath2 === "3A") && (
        <div className="favorite-demos"
           style={{
              width: isChatOpen ? "calc(100% - 420px)" : "100%",
              transition: "width 0.3s ease",
            }}
        > 
             {/* <h1>13</h1> */}
          <Cards data={getHeroDemos3A()} />
        </div>
      )}
      {(keypath1 === "lA300" || keypath2 === "lA300") && (
        <div className="favorite-demos">
             {/* <h1>14</h1> */}
          <Cards data={getHeroDemosLA300()} />
        </div>
      )}
      {(keypath1 === "lB300" || keypath2 === "lB300") && (
        <div className="favorite-demos">
             {/* <h1>15</h1> */}
          <Cards data={getHeroDemosLB300()} />
        </div>
      )}
      {(keypath1 === "ai-design-wins" || keypath2 === "ai-design-wins") && (
        <div className="favorite-demos">
             {/* <h1>16</h1> */}
          <Cards data={getAIDesignWinsDemos()} />
        </div>
      )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "tv" && (
        <div className="favorite-demos">
             {/* <h1>17</h1> */}
          <Videos />
        </div>
      )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "email" && (
        <div className="favorite-demos">
             {/* <h1>18</h1> */}
          <Emails />
        </div>
      )}
      {(keypath1 === "shorts" || keypath2 === "shorts") && (
        <div className="favorite-demos">
             {/* <h1>19</h1> */}
          <Shorts />
        </div>
      )}
      {(keypath1 === "seller-shorts" || keypath2 === "seller-shorts") && (
        <div className="favorite-demos">
             {/* <h1>20</h1> */}
          <Shorts />
        </div>
      )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "contact-us" && (
        <div className="favorite-demos">
             {/* <h1>21</h1> */}
          <ContactUs />
        </div>
      )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "partner-portal" && (
        <div className="favorite-demos">Partner-portal</div>
      )}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] === "github" && (
        <div className="favorite-demos">Github</div>
      )}
      {!filteredDemosLoading &&
        shortNSweetDemos &&
        selectedMenuItem?.keyPath?.[0] === "short-n-sweet" && (
          <div className="favorite-demos">
               {/* <h1>22</h1> */}
            <Cards data={shortNSweetDemos} />
          </div>
        )}
      {!filteredDemosLoading &&
        videos &&
        selectedMenuItem?.keyPath?.[0] === "training" && (
          <div className="favorite-demos">
               <h1>23</h1>
            <StreamCard data={videos} />
          </div>
        )}
      {!filteredDemosLoading &&
        demoLabs &&
        selectedMenuItem?.keyPath?.[0] === "demoLabs" && (
          <div className="favorite-demos">
               {/* <h1>24</h1> */}
            <Cards data={filtered ? filtered : demoLabs} />
          </div>
        )}
      {!filteredDemosLoading &&
        eventsKit &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "eventsKit" && (
          <div className="favorite-demos">
               {/* <h1>25</h1> */}
            <Cards data={eventsKit} />
          </div>
        )}
      {/* Added content display for Whiteboard Lab */}
      {selectedMenuItem?.keyPath?.[0] === "whiteboard-lab" && (
        <div className="favorite-demos">
             {/* <h1>26</h1> */}
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <img
              src="https://sttechexperiencesassets.blob.core.windows.net/whiteboard/TechExcel-AI-Apps-and-Agents.png"
              alt="TechExcel AI Apps and Agents"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
            {/* Link icon overlay - matching LandingPage style */}
            <div
              style={{
                position: "absolute",
                top: "73px",
                right: "16px",
                width: "48px",
                height: "48px",
                background: "rgba(0, 120, 212, 0.9)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                zIndex: "10",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                animation: "subtlePulse 2s infinite",
              }}
              onClick={() =>
                window.open(
                  "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ER9nxZNnCNBBjLes2GRTrNABaP4QbF1Gj_iQfG9ipyWzbQ?e=PNxwMx",
                  "_blank",
                )
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  window.open(
                    "https://microsoftapc-my.sharepoint.com/:wb:/g/personal/v-shkum6_microsoft_com/ER9nxZNnCNBBjLes2GRTrNABaP4QbF1Gj_iQfG9ipyWzbQ?e=PNxwMx",
                    "_blank",
                  );
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="Live whiteboard"
              title="Live whiteboard"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{
                  width: "22px",
                  height: "22px",
                  color: "white",
                  transition: "all 0.3s ease",
                  filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2))",
                }}
              >
                <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Added content display for TechExcel AI Apps and Agent */}
      {selectedMenuItem?.keyPath?.[0] === "techexcel-ai-apps" && (
        <TechExcelView />
      )}

      {/* Added content display for Whiteboard Resources */}
      {(selectedMenuItem?.key === "value-chain-diagram" ||
        selectedMenuItem?.key === "benefits-dependency-network" ||
        selectedMenuItem?.key === "horizon-strategy") && (
        <div>
          <WhiteboardResources selectedSubmenuName={selectedMenuItem?.key} />
        </div>
      )}

      {/* Added content display for Manufacturing Value Chain */}
      {props?.match?.params?.industryName === "manufacturing" && (
        <div>

          <ManufacturingValueChain selectedSubmenuName="manufacturing-value-chain" />
        </div>
      )}

      {props?.match?.params?.industryName === "financial-services" && (
        <div>
          <FSIValueChain selectedSubmenuName="fsi-value-chain" />
        </div>
      )}

      {filteredDemos?.length > 0 && (
        <div className="favorite-demos">
             {/* <h1>27</h1> */}
          <Cards data={filteredDemos} />
        </div>
      )}
    </div>
  );
};

export default Megamap;
