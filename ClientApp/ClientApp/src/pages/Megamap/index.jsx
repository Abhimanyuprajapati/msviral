import { useEffect, useContext, useState, useRef } from "react";
import { useLocation, useHistory } from "react-router-dom";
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
import { AUTHORS, setAcceleratorCard, setShowRealTimeDataCard } from "../../slices/demo";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsChatOpen,
  setFilteredDemos,
  setFilteredVideos,
  setFilteredShorts,
  setSelectedMenuItem,
  setDemoLabs,
} from "../../slices";
import StreamCard from "./components/StreamCard";
import LabDemoCards from "./components/LabDemoCards";
import { LandingPage } from "../../components/LandingPage";
import LandingPageMap from "../../components/LandingPageMap";
import { LandingPage as ArchitectureLandingPage } from "../../components/ArchitectureLandingPage";
import WhiteboardResources from "../../components/WhiteboardResources";
import SharePointEmbed from "./components/SharePointEmbed";
import VideoPlayerEmbed from "./components/VideoPlayerEmbed";
import { Home } from "../Home";
import { Event } from "../Event";
import AzureHomeIcon from "../../assets/AzureHomeIcon";
import AzureLinkIcon from "../../assets/AzureLinkIcon";
import { AcceleratorCard } from "../../components/AcceleratorCard";
import { ShowBicepCard } from "../../components/ShowBicepCard";
const {
  QUESTIONS_FOR_DEMOS,
  QUESTIONS_FOR_VIDEOS,
  QUESTIONS_FOR_SHORTS,
  QUESTIONS_FOR_WHITEBOARD,
  QUESTIONS_FOR_VIRTUAL_PROCTOR,
  QUESTIONS_FOR_CAIP_TV,
  QUESTIONS_FOR_POC,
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
    formattedDemos,
    formattedPocs,
    formattedProductDemos,
    showRealTimeDataCard,
    answerDynamic,
    showAcceleratorCard,
    showRealTimeBicep,
    realTimeBicepUrl,
    showLabcopilot,
    showPageLink,
    showPageLinkURL,
  } = useSelector((state) => state.demo || {});

  // console.log("showRealTimeDataCard=============", showRealTimeDataCard);
  // console.log("answerDynamic=============", answerDynamic);
  // console.log("showAcceleratorCard=============", showAcceleratorCard);
  //  console.log("showRealTimeBicep=============", showRealTimeBicep);
  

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
  const location = useLocation();
  const history = useHistory();

  // Define currentPath early so it can be used in useEffect hooks
  // Use useLocation() hook to get real-time location updates
  const currentPath =
    location?.pathname || props?.location?.pathname || props?.match?.path || "";


  useEffect(() => {
  if (showLabcopilot) {
    dispatch(
      setSelectedMenuItem({
        key: "dream-hands-on-labs",
        keyPath: ["dream-hands-on-labs"],
      })
    );
    history.replace("/map?menu=dream-hands-on-labs");
  }
}, [showLabcopilot, history, dispatch]);


  useEffect(() => {
  if (showRealTimeDataCard) {
    dispatch(
      setSelectedMenuItem({
        key: "azure-hero-demos",
        keyPath: ["azure-hero-demos"],
      })
    );
    history.replace("/map?menu=azure-hero-demos");
  }
}, [showRealTimeDataCard, history, dispatch]);

  useEffect(() => {
  if (showAcceleratorCard) {
    dispatch(
      setSelectedMenuItem({
        key: "chat-view",
        keyPath: ["chat-view"],
      })
    );
    history.replace("/map?menu=chat-view");
  }
}, [showAcceleratorCard, history, dispatch]);

  useEffect(() => {
  if (showRealTimeBicep) {
    dispatch(setShowRealTimeDataCard(false));
    dispatch(
      setSelectedMenuItem({
        key: "bicep-view",
        keyPath: ["bicep-view"],
      })
    );
    history.replace("/map?menu=bicep-view");
  }
}, [showRealTimeBicep, history, dispatch]);

useEffect(() => {
  if (showPageLink && showPageLinkURL) {
    dispatch(setShowRealTimeDataCard(false));

    try {
      // Safely extract pathname from relative or absolute URL
      const urlPath = showPageLinkURL.startsWith('http')
        ? new URL(showPageLinkURL).pathname
        : showPageLinkURL;

      // Optional: validate path matches expected routes
      const validRoutes = ['/landing/', '/whiteboard-resources/', '/video-player', '/file-manager'];
      if (!validRoutes.some(route => urlPath.startsWith(route))) {
        console.warn('Navigation blocked: invalid route', urlPath);
        return;
      }

      // Dispatch menu update (ensure this matches your menu logic)
      dispatch(setSelectedMenuItem(null)); // or your expected structure

      // Use push for reliable navigation
      history.push(urlPath);
      
      // If using React Router v6:
      // navigate(urlPath);
      
    } catch (error) {
      console.error("Navigation error:", error);
    }
  }
}, [showPageLink, showPageLinkURL, history, dispatch]);

  useEffect(() => {
    loadedData && getFavoriteDemos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedData, demos, pocDemos, productDemos]);

  useEffect(() => {
    !loadingData && getLikedDemos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadingData]);
  useEffect(() => {
    // Don't clear filteredDemos when navigating to azure-hero-demos if they exist
    // This allows filtered demos from chatbot to persist when navigating to the page
    // Clear filteredDemos when navigating away from azure-hero-demos or when no filtered demos exist
    if (selectedMenuItem?.key !== "azure-hero-demos") {
      dispatch(setFilteredDemos(null));
    }
    dispatch(setFilteredVideos(null));
    dispatch(setFilteredShorts(null));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displaySubmenu, selectedMenuItem]);

  // Ensure chatbot is open by default on every tab
  useEffect(() => {
    if (!isChatOpen) {
      dispatch(setIsChatOpen(true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMenuItem?.key, currentPath]);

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

  // Removed auto-reset logic - chatbot will only reset via reset button in header

  useEffect(() => {
    if (props?.state?.menu) {
      // Map menu keys from card navigation to sidebar menu keys
      const menuKeyMap = {
        demoLabs: "dream-hands-on-labs",
        eventsKit: "technical-events",
        pocs: "dream-poc-accelerators",
        // Add more mappings as needed
      };

      const mappedKey = menuKeyMap[props?.state?.menu] || props?.state?.menu;

      dispatch(
        setSelectedMenuItem({
          key: mappedKey,
          keyPath: [mappedKey, "dream-demos"],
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
    // console.log(productDemos,"product demis");

    // If chatbot has filtered demos, return those instead of all demos
    if (
      filteredDemos &&
      Array.isArray(filteredDemos) &&
      filteredDemos.length > 0
    ) {
      return filteredDemos;
    }

    // Return all product demos for "All Demos" page
    // Include all product demos, not just the ones in HERO_DEMO_ID array
    return productDemos ?? [];
  };
  const getCosmosDemos = () => {
    return [...(productDemos?.filter((p) => p.id === COSMOS_DEMO_ID) ?? [])];
  };

  const getAllAzureHeroDemos = () => {
    // If chatbot has filtered demos, return those instead of all demos
    if (
      filteredDemos &&
      Array.isArray(filteredDemos) &&
      filteredDemos.length > 0
    ) {
      return filteredDemos;
    }

    // Specific demo IDs to show for azure-hero-demos page (default when no filtered demos)
    const pocsIds = [];
    const industryDemosIds = ["119", "131"];
    const productDemosIds = ["134"];

    // Filter POC demos by ID
    const filteredPocs = (formattedPocs ?? []).filter(
      (poc) => pocsIds.includes(String(poc.id)) && !poc.isHidden,
    );

    // Filter industry demos by ID
    const filteredIndustryDemos = (formattedDemos ?? []).filter(
      (demo) => industryDemosIds.includes(String(demo.id)) && !demo.isHidden,
    );

    // Filter product demos by ID
    const filteredProductDemos = (formattedProductDemos ?? []).filter(
      (demo) => productDemosIds.includes(String(demo.id)) && !demo.isHidden,
    );

    // Combine all filtered demos
    const allDemos = [
      ...filteredProductDemos,
      ...filteredIndustryDemos,
      ...filteredPocs,
    ];

    // Remove duplicates based on title (in case same demo appears in multiple categories)
    const uniqueDemos = Array.from(
      new Set(allDemos.map((obj) => obj.title?.trim().replace(/\r\n/g, ""))),
    )
      .map((title) => {
        return allDemos.find((obj) => obj.title?.trim() === title);
      })
      .filter(Boolean);

    return uniqueDemos;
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

  // Check if we're on the landing page map route
  // Show landing page map by default if no menu item is selected (unless explicitly on /home)
  // or if explicitly on landing-page route
  // currentPath is already defined above
  const isArchitectureLandingPageRoute =
    selectedMenuItem?.key === "architecture-landing-page" ||
    currentPath === "/architecture-landing-page" ||
    isLandingPageRoute; // Also render when we have demoId and levelId in URL

  // Reset architecture page state when switching away from it
  const prevArchitectureRoute = useRef(isArchitectureLandingPageRoute);
  useEffect(() => {
    // If we were on architecture page and now we're not, trigger a reset
    if (prevArchitectureRoute.current && !isArchitectureLandingPageRoute) {
      // Force a re-render by updating the key or clearing any cached state
      // The ArchitectureLandingPage component will handle its own reset via useEffect cleanup
      prevArchitectureRoute.current = isArchitectureLandingPageRoute;
    } else {
      prevArchitectureRoute.current = isArchitectureLandingPageRoute;
    }
  }, [isArchitectureLandingPageRoute]);

  // Check if we're on an agent page
  const isAgentPage =
    selectedMenuItem?.key === "whiteboard-agent" ||
    selectedMenuItem?.key === "virtual-proctor-agent" ||
    selectedMenuItem?.key === "caip-tv-agent" ||
    selectedMenuItem?.key === "poc-agent" ||
    currentPath === "/whiteboard-agent" ||
    currentPath === "/virtual-proctor-agent" ||
    currentPath === "/caip-tv-agent" ||
    currentPath === "/poc-agent";

  // Check if we're on a whiteboard-resources route
  const isWhiteboardResourcesRoute =
    currentPath.startsWith("/whiteboard-resources") ||
    selectedMenuItem?.key === "whiteboard-resources" ||
    selectedMenuItem?.keyPath?.includes("whiteboard-resources");

  // Check if we're on a video-player route
  const isVideoPlayerRoute = currentPath.startsWith("/video-player");

  // Extract video URL and label from query params
  const getVideoParams = () => {
    if (!isVideoPlayerRoute) return { videoUrl: null, videoLabel: null };

    const searchParams = new URLSearchParams(
      location?.search || props?.location?.search || window.location.search,
    );
    const videoUrl =
      searchParams.get("url") ||
      location?.state?.url ||
      props?.location?.state?.url;
    const videoLabel =
      searchParams.get("label") ||
      location?.state?.label ||
      props?.location?.state?.label ||
      "Video";

    return { videoUrl, videoLabel };
  };

  const { videoUrl, videoLabel } = getVideoParams();

  // Extract submenu name from URL path
  const getWhiteboardSubmenuName = () => {
    if (currentPath.startsWith("/whiteboard-resources/")) {
      // Extract the submenu name from the path (e.g., "/whiteboard-resources/value-chain-diagram" -> "value-chain-diagram")
      const pathParts = currentPath.split("/").filter((part) => part);
      const submenuIndex = pathParts.indexOf("whiteboard-resources");
      if (submenuIndex !== -1 && pathParts.length > submenuIndex + 1) {
        return pathParts[submenuIndex + 1];
      }
    }
    // Check if selectedMenuItem has a submenu key
    if (
      selectedMenuItem?.key &&
      selectedMenuItem.key !== "whiteboard-resources" &&
      [
        "value-chain-diagram",
        "benefits-dependency-network",
        "horizon-strategy",
      ].includes(selectedMenuItem.key)
    ) {
      return selectedMenuItem.key;
    }
    return null;
  };

  const whiteboardSubmenuName = getWhiteboardSubmenuName();

  // Helper function to calculate chatbot width consistently across all tabs
  const getChatbotWidth = () => {
    // First try to get width from .col element (used in cards/shorts pages)
    const colElement = document?.getElementsByClassName("col")?.[0];
    if (colElement?.clientWidth) {
      return colElement.clientWidth;
    }

    // Fallback: calculate from container width
    const megaMapElement = document?.querySelector(".mega_map");
    if (megaMapElement?.clientWidth) {
      return megaMapElement.clientWidth - 100; // Account for padding/margins
    }

    // Final fallback: use viewport width minus sidebar
    const sidebarWidth =
      document?.querySelector(".ant-layout-sider")?.offsetWidth ||
      document?.querySelector('[class*="sidebarContainer"]')?.offsetWidth ||
      50; // Default collapsed sidebar width
    return window.innerWidth - sidebarWidth - 100;
  };

  // Debug logging for industry selection (after currentPath is defined)
  // console.log("selectedMenuItem:", selectedMenuItem);
  // console.log("keypath1:", keypath1, "keypath2:", keypath2);
  // console.log("selectedMenuItem.key:", selectedMenuItem?.key);
  // console.log("currentPath:", currentPath);
  // console.log("isArchitectureLandingPageRoute:", isArchitectureLandingPageRoute);
  // console.log("isAgentPage:", isAgentPage);

  // console.log("messages", messages);

  const isLandingPageMapRoute =
    (selectedMenuItem?.key === "landing-page" ||
      currentPath === "/landing-page" ||
      currentPath === "/" ||
      (!selectedMenuItem?.key &&
        currentPath !== "/home" &&
        !keypath1 &&
        !keypath2)) &&
    !isArchitectureLandingPageRoute &&
    !isAgentPage &&
    !isWhiteboardResourcesRoute &&
    !isVideoPlayerRoute;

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
      {!isLandingPageMapRoute &&
        !isArchitectureLandingPageRoute &&
        !isAgentPage &&
        !isWhiteboardResourcesRoute &&
        !isVideoPlayerRoute && <BreadCrumb />}
      {/* Chatbot for all pages except agent pages (which have their own chatbot) */}
      {isChatOpen && !isAgentPage && (
        <div
          className="chatbot-wrapper"
          style={{
            position: "fixed",
            right: "20px",
            bottom: "24px",
            top: "110px",
            width: "400px",
            zIndex: 99999,
          }}
        >
          <ChatBot
            messages={messages}
            setMessages={setMessages}
            authors={AUTHORS}
            selectedMenu={selectedMenuItem?.keyPath?.slice(-1)?.[0]}
            questions={
              selectedMenuItem?.key === "whiteboard-agent"
                ? QUESTIONS_FOR_WHITEBOARD
                : selectedMenuItem?.key === "virtual-proctor-agent"
                  ? QUESTIONS_FOR_VIRTUAL_PROCTOR
                  : selectedMenuItem?.key === "caip-tv-agent"
                    ? QUESTIONS_FOR_CAIP_TV
                    : selectedMenuItem?.key === "poc-agent"
                      ? QUESTIONS_FOR_POC
                      : selectedMenuItem?.keyPath?.slice(-1)?.[0] === "shorts"
                        ? QUESTIONS_FOR_SHORTS
                        : selectedMenuItem?.keyPath?.slice(-1)?.[0] === "tv"
                          ? QUESTIONS_FOR_VIDEOS
                          : QUESTIONS_FOR_DEMOS
            }
          />
        </div>
      )}
      {/* Chatbot icon button for all pages when chatbot is closed */}
      {selectedMenuItem?.keyPath?.slice(-1)?.[0] !== "email" &&
        !isChatOpen &&
        !isAgentPage && (
          <div
            title="DREAM Demo Copilot"
            className="chatbot-icon"
            onClick={() => dispatch(setIsChatOpen((value) => !value))}
          >
            <img src={ChatIcon} alt="chat_bot_icon" />
          </div>
        )}
      {(filteredDemosLoading || filteredShortsLoading) && !isChatOpen && (
        <div className="demo-loading">
          <LoadingRing />
        </div>
      )}
      {!isVideoPlayerRoute &&
        searchTerm &&
        !filteredDemosLoading &&
        Array.isArray(filteredDemos) &&
        !filteredDemos?.length && (
          <div className="no-filtered-demos">No demos found.</div>
        )}
      {!isVideoPlayerRoute &&
        (technologies.length > 0 ||
          demoType.length > 0 ||
          selectedIndustries.length > 0) &&
        Array.isArray(filteredDemos) &&
        !filteredDemos?.length && (
          <div className="no-filtered-demos">No demos found.</div>
        )}
      {/* Only show favorite demos when explicitly on /home route, not on landing page */}
      {/* Only show favorite demos when explicitly on /home route and not on landing page */}
      {!technologies.length &&
        !demoType.length &&
        !selectedIndustries.length &&
        !searchTerm &&
        !filteredDemosLoading &&
        !selectedMenuItem &&
        !displaySubmenu &&
        favoriteDemos?.length > 0 &&
        !filteredDemos?.length &&
        (props?.location?.pathname === "/home" || currentPath === "/home") &&
        !isLandingPageMapRoute &&
        !isVideoPlayerRoute && (
          <div className="favorite-demos">
            {/* <h1>111</h1> */}
            <Cards data={favoriteDemos} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (selectedMenuItem?.keyPath?.slice(-1)?.[0] === "industry" ||
          (keypath2 === "industry" && (
            <div className="favorite-demos">
              {/* <h1>2</h1> */}
              <Cards
                data={getFormattedDemos(
                  props?.state?.openId
                    ? (industries
                        ?.filter(
                          (i) =>
                            i.name.toLowerCase() ===
                            selectedMenuItem.key.toLowerCase(),
                        )?.[0]
                        ?.demos?.filter((d) => d.id == props?.state?.openId) ??
                        [])
                    : (industries?.filter(
                        (i) =>
                          i.name.toLowerCase() ===
                          selectedMenuItem.key.toLowerCase(),
                      )?.[0]?.demos ?? []),
                )}
              />
            </div>
          )))}
      {!isVideoPlayerRoute &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "pocs" && (
          <div className="favorite-demos">
            {/* <h1>3</h1> */}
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
      {!isVideoPlayerRoute &&
        (selectedMenuItem?.keyPath?.slice(-1)?.[0] === "product" ||
          (keypath2 === "product" && (
            <div className="favorite-demos">
              {/* <h1>4</h1> */}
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
          )))}
      {!isVideoPlayerRoute &&
        (keypath1 === "azure-demos" || keypath2 === "azure-demos") && (
          <div className="favorite-demos">
            {/* <h1>5</h1> */}
            <Cards data={getAzureOpenAIDemos()} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "liked-demos" &&
        likedDemos?.length > 0 && (
          <div className="favorite-demos">
            {/* <h1>6</h1> */}
            <Cards data={likedDemos} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "mf-demos" || keypath2 === "mf-demos") && (
          <div className="favorite-demos">
            {/* <h1>7</h1> */}
            <Cards data={getMFDemos()} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "Microsoft Fabric Dream Demos" ||
          keypath2 === "Microsoft Fabric Dream Demos") && (
          <div className="favorite-demos">
            {/* <h1>8</h1> */}
            <Cards
              data={getMFDemos().filter(
                (demo) => demo.id === 98 || demo.id === 116,
              )}
            />
          </div>
        )}
      {!isVideoPlayerRoute && (keypath1 === "home" || keypath2 === "home") && (
        <div className="favorite-demos">
          {/* <h1>9</h1> */}
          <Cards data={favoriteDemos} />
        </div>
      )}
      {!isVideoPlayerRoute &&
        (keypath1 === "cosmos-demos" || keypath2 === "cosmos-demos") && (
          <div className="favorite-demos">
            {/* <h1>10</h1> */}
            <Cards data={getCosmosDemos()} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "azure-hero-demos" ||
          keypath2 === "azure-hero-demos" ||
          selectedMenuItem?.key === "azure-hero-demos") && (
          <>
            {/* Navbar matching SharePointEmbed style */}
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
                  Azure Hero Demos and DREAM Demos
                </button>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                {/* Home icon */}

                <div style={{ cursor: "pointer" }}>
                  <div
                    onClick={() => {
                      dispatch(setSelectedMenuItem(null));
                      history.push("/map");
                    }}
                  >
                    <AzureHomeIcon />
                  </div>
                </div>
              </div>
            </div>

            {/* Content container with matching margins */}
            <div
              style={{
                margin: "10px 20px 0px 20px",
                width: "calc(100% - 40px)",
                boxSizing: "border-box",
                height: "calc(100vh - 140px)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Cards data={getAllAzureHeroDemos()} />
            </div>
          </>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "dream-poc-accelerators" ||
          keypath2 === "dream-poc-accelerators" ||
          selectedMenuItem?.key === "dream-poc-accelerators") && (
          <>
            {/* Navbar matching SharePointEmbed style */}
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
                  DREAM PoC Accelerators
                </button>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                {/* External link icon */}
                <div
                  onClick={() =>
                    window.open("https://accelerators.ms/", "_blank")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      window.open("https://accelerators.ms/", "_blank");
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label="Open accelerators.ms in new tab"
                  title="Open accelerators.ms in new tab"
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
                      history.push("/map");
                    }}
                  >
                    <AzureHomeIcon />
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                margin: "10px 20px 20px 20px",
                width: "calc(100% - 40px)",
                boxSizing: "border-box",
                height: "calc(100vh - 130px)",
                paddingRight: isChatOpen ? "428px" : "0",
              }}
            >
              <div
                style={{
                  backgroundColor: "#fff",
                  overflow: "hidden",
                  position: "relative",
                  height: "calc(100vh - 130px)",
                  width: "100%",
                  border: "1px solid #d0d0d0",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Link icon overlay in top left */}
                <div
                  onClick={() =>
                    window.open("https://accelerators.ms/", "_blank")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      window.open("https://accelerators.ms/", "_blank");
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label="Open accelerators.ms in new tab"
                  title="Open accelerators.ms in new tab"
                  style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    zIndex: 10,
                    cursor: "pointer",
                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                    borderRadius: "50%",
                    width: "56px",
                    height: "56px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease-in-out",
                    backdropFilter: "blur(4px)",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <AzureLinkIcon />
                </div>
                <img
                  src="https://sttechexperiencesassets.blob.core.windows.net/techexperience/GSA.png"
                  alt="DREAM PoC Accelerators"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </div>
            </div>
          </>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "dream-hands-on-labs" ||
          keypath2 === "dream-hands-on-labs" ||
          selectedMenuItem?.key === "dream-hands-on-labs") && (
          <SharePointEmbed
            sharePointUrl="https://nam06.safelinks.protection.outlook.com/?url=https%3A%2F%2Faka.ms%2Ftechlabs&data=05%7C02%7Cv-shkum6%40microsoft.com%7C896511e3aa5f45141a5d08de483baf61%7C72f988bf86f141af91ab2d7cd011db47%7C1%7C0%7C639027618372317218%7CUnknown%7CTWFpbGZsb3d8eyJFbXB0eU1hcGkiOnRydWUsIlYiOiIwLjAuMDAwMCIsIlAiOiJXaW4zMiIsIkFOIjoiTWFpbCIsIldUIjoyfQ%3D%3D%7C0%7C%7C%7C&sdata=D4BhPZoQbcw22WT6AJEerIDzrwplpnXYFN9Z%2Fut8DKI%3D&reserved=0"
            title="DREAM Hands-on Labs"
            imageUrl="https://sttechexperiencesassets.blob.core.windows.net/techexperience/HOL.png"
          />
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "technical-events" ||
          keypath2 === "technical-events" ||
          selectedMenuItem?.key === "technical-events") && <Home />}
      {!isVideoPlayerRoute &&
        (keypath1 === "caip-tv" ||
          keypath2 === "caip-tv" ||
          selectedMenuItem?.key === "caip-tv") && <Home />}
      {(keypath1 === "technical-whiteboards" ||
        keypath2 === "technical-whiteboards" ||
        selectedMenuItem?.key === "technical-whiteboards") &&
        !isVideoPlayerRoute &&
        !isArchitectureLandingPageRoute && (
          <>
            {/* Navbar matching SharePointEmbed style */}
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
                  Technical Whiteboards
                </button>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                {/* Home icon */}
                <div style={{ cursor: "pointer" }}>
                  <div
                    onClick={() => {
                      dispatch(setSelectedMenuItem(null));
                      history.push("/map");
                    }}
                  >
                    <AzureHomeIcon />
                  </div>
                </div>
              </div>
            </div>

            {/* Content container with matching margins */}
            <div
              style={{
                margin: "10px 20px 0px 20px",
                width: "calc(100% - 40px)",
                boxSizing: "border-box",
                height: "calc(100vh - 130px)",
              }}
            >
              <ArchitectureLandingPage />
            </div>
          </>
        )}

      {/* Show landing page map when on landing page route or by default */}
      {showAcceleratorCard && currentPath !== "/home" ? (
        <AcceleratorCard props={answerDynamic} />
      ) : (
        isLandingPageMapRoute && !isVideoPlayerRoute && <LandingPageMap />
      )}
      {showRealTimeBicep && currentPath !== "/home" ? (
        <ShowBicepCard props={realTimeBicepUrl} />
      ) : (
        isLandingPageMapRoute && !isVideoPlayerRoute && currentPath === "/home" && <LandingPageMap />
      )}

      {/* {currentPath === "/home" || isLandingPageMapRoute && !isVideoPlayerRoute ? (
  <LandingPageMap />
) : (
  <>
    {showAcceleratorCard && <AcceleratorCard props={answerDynamic} />}
    {showRealTimeBicep && <ShowBicepCard/>}
  </>
)} */}

      {/* Show Architecture Landing Page when selected */}
      {isArchitectureLandingPageRoute && !isVideoPlayerRoute && (
        <>
          {/* {console.log("Rendering ArchitectureLandingPage, isArchitectureLandingPageRoute:", isArchitectureLandingPageRoute)} */}
          <ArchitectureLandingPage
            key={`${currentPath}-${selectedMenuItem?.key || ""}`}
          />
          {/* Chatbot is rendered above for all pages, so it will show here too */}
        </>
      )}

      {/* Show Whiteboard Resources when on whiteboard-resources route */}
      {isWhiteboardResourcesRoute && !isVideoPlayerRoute && (
        <WhiteboardResources
          selectedSubmenuName={whiteboardSubmenuName || ""}
        />
      )}

      {/* Show Video Player Embed when on video-player route */}
      {isVideoPlayerRoute && videoUrl && (
        <>
          {/* {console.log("Rendering VideoPlayerEmbed, videoUrl:", videoUrl, "videoLabel:", videoLabel)} */}
          <VideoPlayerEmbed videoUrl={videoUrl} title={videoLabel || "Video"} />
        </>
      )}

      {/* Show Event page when on /events/:id route */}
      {currentPath.startsWith("/events/") && !isVideoPlayerRoute && <Event />}

      {/* Show Agent Pages with Chatbot */}
      {isAgentPage && (
        <div
          className="agent-page"
          style={{
            padding: "20px",
            minHeight: "100vh",
            width: "100%",
            position: "relative",
            boxSizing: "border-box",
          }}
        >
          {/* Chatbot for Agent Pages */}
          {isChatOpen && (
            <div
              className="chatbot-wrapper"
              style={{
                position: "fixed",
                right: "24px",
                bottom: "24px",
                top: "110px",
                width: "400px",
                zIndex: 99999,
              }}
            >
              <ChatBot
                messages={messages}
                setMessages={setMessages}
                authors={AUTHORS}
                selectedMenu={selectedMenuItem?.key}
                questions={
                  selectedMenuItem?.key === "whiteboard-agent"
                    ? QUESTIONS_FOR_WHITEBOARD
                    : selectedMenuItem?.key === "virtual-proctor-agent"
                      ? QUESTIONS_FOR_VIRTUAL_PROCTOR
                      : selectedMenuItem?.key === "caip-tv-agent"
                        ? QUESTIONS_FOR_CAIP_TV
                        : selectedMenuItem?.key === "poc-agent"
                          ? QUESTIONS_FOR_POC
                          : QUESTIONS_FOR_DEMOS
                }
              />
            </div>
          )}
          {!isChatOpen && (
            <div
              title="Open Chatbot"
              className="chatbot-icon"
              onClick={() => dispatch(setIsChatOpen(true))}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                bottom: "auto",
              }}
            >
              <img src={ChatIcon} alt="Chat Bot" />
            </div>
          )}
        </div>
      )}

      {/* Show landing page map and snackable items when on "All Demos" (hero-demos) */}
      {/* If filteredDemos exist (from chatbot), show those; otherwise show landing page */}
      {(keypath1 === "hero-demos" ||
        keypath2 === "hero-demos" ||
        selectedMenuItem?.key === "hero-demos" ||
        (currentPath === "/home" &&
          selectedMenuItem?.key !== "landing-page")) &&
        !isLandingPageMapRoute &&
        !isArchitectureLandingPageRoute &&
        !isAgentPage &&
        !filteredDemos?.length && <LandingPageMap />}

      {isLandingPageRoute && !isLandingPageMapRoute && !isVideoPlayerRoute && currentPath === "/home" && (
        <LandingPage />
      )}
      {!isVideoPlayerRoute && (keypath1 === "1A" || keypath2 === "1A") && (
        <div className="favorite-demos">
          {/* <h1>12</h1> */}
          <Cards data={getHeroDemos1A()} />
        </div>
      )}
      {!isVideoPlayerRoute && (keypath1 === "1B" || keypath2 === "1B") && (
        <div className="favorite-demos">
          {/* <h1>20</h1> */}
          <Cards data={getHeroDemos1B()} />
        </div>
      )}
      {!isVideoPlayerRoute && (keypath1 === "2A" || keypath2 === "2A") && (
        <div className="favorite-demos">
          {/* <h1>21</h1> */}
          <Cards data={getHeroDemos2A()} />
        </div>
      )}
      {!isVideoPlayerRoute && (keypath1 === "3A" || keypath2 === "3A") && (
        <div className="favorite-demos">
          {/* <h1>22</h1> */}
          <Cards data={getHeroDemos3A()} />
        </div>
      )}
      {!isVideoPlayerRoute &&
        (keypath1 === "lA300" || keypath2 === "lA300") && (
          <div className="favorite-demos">
            {/* <h1>23</h1> */}
            <Cards data={getHeroDemosLA300()} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "lB300" || keypath2 === "lB300") && (
          <div className="favorite-demos">
            {/* <h1>24</h1> */}
            <Cards data={getHeroDemosLB300()} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "ai-design-wins" || keypath2 === "ai-design-wins") && (
          <div className="favorite-demos">
            {/* <h1>25</h1> */}
            <Cards data={getAIDesignWinsDemos()} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "tv" && (
          <div className="favorite-demos">
            <Videos />
          </div>
        )}
      {!isVideoPlayerRoute &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "email" && (
          <div className="favorite-demos">
            <Emails />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "shorts" || keypath2 === "shorts") && (
          <div className="favorite-demos">
            <Shorts />
          </div>
        )}
      {!isVideoPlayerRoute &&
        (keypath1 === "seller-shorts" || keypath2 === "seller-shorts") && (
          <div className="favorite-demos">
            <Shorts />
          </div>
        )}
      {!isVideoPlayerRoute &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "contact-us" && (
          <div className="favorite-demos">
            <ContactUs />
          </div>
        )}
      {!isVideoPlayerRoute &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "partner-portal" && (
          <div className="favorite-demos">Partner-portal</div>
        )}
      {!isVideoPlayerRoute &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "github" && (
          <div className="favorite-demos">Github</div>
        )}
      {!isVideoPlayerRoute &&
        !filteredDemosLoading &&
        shortNSweetDemos &&
        selectedMenuItem?.keyPath?.[0] === "short-n-sweet" && (
          <div className="favorite-demos">
            {/* <h1>13</h1> */}
            <Cards data={shortNSweetDemos} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        !filteredDemosLoading &&
        videos &&
        selectedMenuItem?.keyPath?.[0] === "training" && (
          <div className="favorite-demos">
            {/* <h1>14</h1> */}
            <StreamCard data={videos} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        !filteredDemosLoading &&
        demoLabs &&
        selectedMenuItem?.keyPath?.[0] === "demoLabs" && (
          <div className="favorite-demos">
            {/* <h1>15</h1> */}
            <Cards data={filtered ? filtered : demoLabs} />
          </div>
        )}
      {!isVideoPlayerRoute &&
        !filteredDemosLoading &&
        eventsKit &&
        selectedMenuItem?.keyPath?.slice(-1)?.[0] === "eventsKit" && (
          <div className="favorite-demos">
            {/* <h1>16</h1> */}
            <Cards data={eventsKit} />
          </div>
        )}
      {/* Show filtered demos from chatbot on "All Demos" page */}
      {/* {!isVideoPlayerRoute && filteredDemos?.length > 0 && 
       (keypath1 === "hero-demos" || 
        keypath2 === "hero-demos" || 
        selectedMenuItem?.key === "hero-demos" ||
        currentPath === "/home") && (
        <div className="favorite-demos">
              <h1>17</h1>
          <Cards data={filteredDemos} />
        </div>
      )} */}

      {/* Show filtered demos from chatbot if they exist */}
      {(keypath1 === "hero-demos" ||
        keypath2 === "hero-demos" ||
        selectedMenuItem?.key === "hero-demos") &&
        !isLandingPageMapRoute &&
        !isArchitectureLandingPageRoute &&
        !isAgentPage &&
        !isVideoPlayerRoute &&
        filteredDemos?.length > 0 && (
          <div className="favorite-demos">
            {/* <h1>11</h1> */}
            <Cards data={filteredDemos} />
          </div>
        )}

      {/* showRealTimeDataCard */}
      {/* {
        showRealTimeDataCard && (
                <div className="favorite-demos">
          <Cards data={realTimeDataCard} />
        </div>
        )
      } */}

      {/* {
  showRealTimeDataCard &&
  isChatbotRoute && (
    <div className="favorite-demos">
      <Cards data={realTimeDataCard} />
    </div>
  )
} */}
    </div>
  );
};

export default Megamap;
