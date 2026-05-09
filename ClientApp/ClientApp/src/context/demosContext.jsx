import { createContext, useRef, useState } from "react";
import Fuse from "fuse.js";
import Services from "../services";
import { getDemoLinks } from "../constants";
import { useDispatch, useSelector } from "react-redux";
import {
  AUTHORS,
  setAnswer,
  setAnswerMessages,
  setSuggestedQuestion,
  setSellerResponse,
  setAgentResponse,
  setNextAgent,
  setDemos,
  setEmails,
  setFavoriteDemos,
  setFilteredDemos,
  setFilteredDemosLoading,
  setFilteredShorts,
  setFilteredShortsLoading,
  setIndustries,
  setLoadedData,
  setLoadingData,
  setPocDemos,
  setProductDemos,
  setProductDemosByTechnology,
  setShortNSweetDemos,
  setShorts,
  setLikedDemos,
  setTags,
  setTechnologies,
  setDemoType,
  setSelectedIndustries,
  setVideos,
  setDemoLabs,
  setEventsKit,
  setBicepTemplateUrl,
  setResponseVideoAsset,
  // setRealTimeDataCard,
  setAnswerDynamic,
  setShowRealTimeDataCard,
  setAcceleratorCard,
  setShowRealTimeBicep,
  setRealTimeBicepUrl,
  setLabcopilot,
  setShowPageLink,
  setShowPageLinkURL,
  incrementCount,
} from "../slices";
import { useHistory } from "react-router-dom";

const {
  DEMO_SEARCH_URL,
  SHORTS_SEARCH_URL,
  QUESTIONS_FOR_DEMOS,
  DEMO_TYPE,
  ORCHESTRATOR_URL,
  ORCHESTRATOR_Real,
} = window.config;

const DemosContextProvider = ({ children }) => {
  let {
    formattedDemos,
    formattedPocs,
    formattedProductDemos,
    formattedShorts,
    shorts,
    productDemos,
    demos,
    demoResourceData,
    pocDemos,
  } = useSelector((state) => state.demo || {});
  const { technologies, selectedIndustries, demoType } = useSelector(
    (state) => state.filter,
  );

  const dispatch = useDispatch();
  const [messages, setMessages] = useState([
    {
      author: AUTHORS[0],
      suggestedActions: QUESTIONS_FOR_DEMOS.map((d) => ({
        type: "reply",
        value: d,
      })),
      text: "Hello, how can I help you?",
      timestamp: new Date(),
    },
  ]);

  const getTaggedDemos = () => {
    const susDemos = formattedDemos.filter(
      (s) =>
        s.title.toLowerCase().includes("sustainability") &&
        s.industryId === "industry6",
    );
    const newSusDemos = susDemos.map((s) => ({
      ...s,
      industryId: `industry10`,
    }));

    const demos = [
      ...formattedDemos,
      ...newSusDemos,
      ...formattedPocs,
      ...formattedProductDemos,
    ];

    let filtersDemos = [...demos];
    if (selectedIndustries?.length > 0) {
      filtersDemos = filtersDemos?.filter((d) =>
        selectedIndustries.map((s) => s.id).includes(d?.industryId),
      );
    }

    if (demoType?.length > 0) {
      if (demoType.includes(DEMO_TYPE[0])) {
        filtersDemos = filtersDemos?.filter((d) => d.isBDM);
      }
      if (demoType.includes(DEMO_TYPE[1])) {
        filtersDemos = filtersDemos?.filter((d) => d.isTDM);
      }

      if (demoType.includes(DEMO_TYPE[2])) {
        filtersDemos = filtersDemos?.filter((d) => d.isEndtoEnd);
      }
      if (demoType.includes(DEMO_TYPE[3])) {
        filtersDemos = filtersDemos?.filter((d) => d.isSnackable);
      }
    }
    if (technologies?.length > 0) {
      filtersDemos = filtersDemos?.filter((demo) => {
        // Check if the demo has any tags that match the selected tags
        return demo.tags?.some((tag) =>
          technologies.some((selectedTag) => selectedTag === tag.title),
        );
      });
    }

    filtersDemos = filtersDemos.map((f) => ({ ...f, hideVideo: true }));

    const uniqueDemos = Array.from(
      new Set(filtersDemos.map((obj) => obj.title.trim().replace(/\r\n/g, ""))),
    ).map((title) => {
      return filtersDemos.find((obj) => obj.title.trim() === title.trim());
    });

    return uniqueDemos;
  };

  const getFavoriteDemos = () => {
    if (
      formattedDemos?.length &&
      formattedPocs?.length &&
      formattedDemos?.length
    ) {
      const favoriteDemos = [
        ...formattedProductDemos,
        ...formattedPocs,
        ...formattedDemos,
      ].filter((d) => d.isFavorite);
      dispatch(setFavoriteDemos(favoriteDemos));
    }
  };
  const getLikedDemos = () => {
    if (
      formattedDemos?.length &&
      formattedPocs?.length &&
      formattedDemos?.length
    ) {
      const favoriteDemos = [
        ...formattedProductDemos,
        ...formattedPocs,
        ...formattedDemos,
      ].filter((d) => d.isLiked);
      dispatch(setLikedDemos(favoriteDemos));
    }
  };

  const searchDemos = (text) => {
    const finalDemos = [
      ...formattedProductDemos,
      ...formattedPocs,
      ...formattedDemos,
    ];

    const fuse = new Fuse(finalDemos, {
      keys: [
        { name: "title", weight: 100 },
        { name: "description", weight: 100 },
      ],
      shouldSort: false,
      threshold: 0.4,
    });

    const filteredDemos = fuse
      .search(text)
      .map((d) => d.item)
      .map((d) => ({ ...d, title: d.title.replace(/\r\n/g, "") }));

    const uniqueDemos = Array.from(
      new Set(filteredDemos.map((obj) => obj.title)),
    ).map((title) => {
      return filteredDemos.find((obj) => obj.title === title);
    });
    if (uniqueDemos) dispatch(setFilteredDemos(uniqueDemos));
  };

  const hardCoded = () => {
    dispatch(setAnswer(""));
    dispatch(setFilteredDemosLoading(true));
    dispatch(setFilteredDemos([]));
    dispatch(setTechnologies([]));
    dispatch(setSelectedIndustries([]));
    dispatch(setDemoType([]));

    dispatch(
      setAnswer(
        "Yes, you can create your own configurable demo using <b>https://app-configurable-fabric-dream-demo.azurewebsites.net/</b>",
      ),
    );
    dispatch(setFilteredDemosLoading(false));
  };

  const searchDemosViaOpenAI = (text) => {
    // console.log("searchDemosViaOpenAI")
    dispatch(setAnswer(""));
    dispatch(setFilteredDemosLoading(true));
    dispatch(setFilteredDemos([]));
    dispatch(setTechnologies([]));
    dispatch(setSelectedIndustries([]));
    dispatch(setDemoType([]));

    fetch(DEMO_SEARCH_URL, {
      method: "POST",
      body: JSON.stringify({ searchTerm: text }),
    })
      .then((res) => res.json())
      .then((res) => {
        res?.answer && dispatch(setAnswer(res?.answer));
        const pocs = res?.pocs;
        const industryDemos = res?.industryDemos;
        const productDemos = res?.productDemos;
        let filteredPocs = [],
          filteredDemos = [],
          filteredProductDemos = [];

        if (pocs?.length) {
          filteredPocs = formattedPocs.filter(
            (i) => pocs.includes(i.id) && !i.isHidden,
          );
        }

        if (industryDemos?.length) {
          filteredDemos = formattedDemos.filter(
            (i) => industryDemos.includes(i.id) && !i.isHidden,
          );
        }

        if (productDemos?.length) {
          filteredProductDemos = formattedProductDemos.filter(
            (i) => productDemos.includes(i.id) && !i.isHidden,
          );
        }

        const filtered = [
          ...filteredProductDemos,
          ...filteredDemos,
          ...filteredPocs,
        ];

        const uniqueDemos = Array.from(
          new Set(
            filtered.map((obj) => obj.title.trim().replaceAll("\r\n", "")),
          ),
        ).map((title) => {
          return filtered.find((obj) => obj.title.trim() === title.trim());
        });

        dispatch(setFilteredDemos([...uniqueDemos]));
      })
      .catch((err) => console.error(err))
      .finally(() => dispatch(setFilteredDemosLoading(false)));
  };

  const searchShortsOpenAI = (text) => {
    dispatch(setFilteredShortsLoading(true));
    dispatch(setFilteredShorts([]));
    dispatch(setAnswer(""));

    fetch(SHORTS_SEARCH_URL, {
      method: "POST",
      body: JSON.stringify({ searchTerm: text }),
    })
      .then((res) => res.json())
      .then((res) => {
        res?.answer && dispatch(setAnswer(res?.answer));

        const shortIds = res?.ids;
        let filteredVideos = [];
        if (shortIds?.length) {
          filteredVideos = formattedShorts.filter((i) =>
            shortIds.includes(i.id),
          );
        }

        dispatch(setFilteredShorts(filteredVideos));
      })
      .catch((err) => console.error(err))
      .finally(() => dispatch(setFilteredShortsLoading(false)));
  };

  const searchShorts = (text) => {
    dispatch(setFilteredShortsLoading(true));
    dispatch(setFilteredShorts([]));

    const fuse = new Fuse(shorts, {
      keys: [
        { name: "demo", weight: 100 },
        { name: "name", weight: 100 },
        { name: "description", weight: 100 },
      ],
      shouldSort: true,
      threshold: 0.4,
    });

    const filteredDemos = fuse.search(text).map((d) => d.item);

    if (filteredDemos.length > 0) {
      dispatch(setFilteredShorts(filteredDemos));
    } else {
      dispatch(setFilteredShorts([]));
    }
    dispatch(setFilteredShortsLoading(false));
  };


const searchViaOrchestrator = (text, agentType) => {
  dispatch(setAnswer(""));
  dispatch(setFilteredDemosLoading(true));
  dispatch(setFilteredDemos([]));
  dispatch(setAnswerDynamic([]));
  dispatch(setFilteredShorts([]));
  dispatch(setTechnologies([]));
  dispatch(setSelectedIndustries([]));
  dispatch(setDemoType([]));

  fetch(ORCHESTRATOR_Real, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      session_id: "session_abc",
      query: text,
    }),
  })
    .then((res) => res.json())
    .then((res) => {
      // console.log("res =====", res);
      const { response } = res?.result;

      dispatch(setShowRealTimeDataCard(false));
      dispatch(setAcceleratorCard(false));
      dispatch(setShowRealTimeBicep(false));
      dispatch(setShowPageLink(false));
      dispatch(setLabcopilot(false));

      dispatch(incrementCount())

      // condition only for megaMapChatbot_prod_agent
      if (res?.agent_used === "megaMapChatbot_prod_agent") {
        if (response?.pocs || response?.industryDemos || response?.productDemos) {
          const getFiltered = (ids, source) => {
            const strIds = new Set(ids.map(String));
            return source.filter((i) => strIds.has(String(i.id)) && !i.isHidden);
          };
          const combined = [
            ...getFiltered(response.productDemos, formattedProductDemos),
            ...getFiltered(response.industryDemos, formattedDemos),
            ...getFiltered(response.pocs, formattedPocs),
          ];
          const uniqueDemos = Array.from(
            new Map(
              combined.map((obj) => [
                obj.title.trim().replace(/\r?\n/g, ""),
                obj,
              ])
            ).values()
          );
          dispatch(setShowRealTimeDataCard(true));
          dispatch(setFilteredDemos(uniqueDemos));
        }
      }

      // condition only for poc_accelerator_agent
      if (res?.agent_used === "poc_accelerator_agent") {
        if (response?.accelerators_list) {
          dispatch(setAcceleratorCard(true));
          dispatch(setAnswerDynamic(response.accelerators_list));
        }
      }

      // condition only for whiteboard_api_agent
      if (res?.agent_used === "whiteboard_api_agent") {
        if (res?.result?.response?.["demo link"]) {
          dispatch(setShowPageLink(true));
          dispatch(setShowPageLinkURL(res?.result?.response?.["demo link"]));
        }else{
           // dispatch(setShowRealTimeDataCard(true));
        }
        if (res?.result?.response?.zip_file) {
          dispatch(setShowRealTimeBicep(true));
          dispatch(setRealTimeBicepUrl(res.result.response.zip_file));
        }
      }

      // condition only for labcopilot_agent
      if (res?.agent_used === "labcopilot_agent") {
        if (res?.result?.response?.assets) {
          dispatch(setLabcopilot(true));
        }
      }

      // if (res?.agent_used === "dataandairesources_agent") {
      //   if (
      //     response?.events ||
      //     response?.resources ||
      //     response?.communityCalls ||
      //     response?.securityPortals ||
      //     response?.endToEndTrainings ||
      //     response?.fabricDemos
      //   ) {
      //     const getFiltered = (ids, source) => {
      //       const strIds = new Set(ids.map(String));
      //       return source.filter((i) => strIds.has(String(i.id)) && !i.isHidden);
      //     };
      //     const combined = [
      //       ...getFiltered(response.resources, demoResourceData),
      //     ];
      //     const uniqueDemos = Array.from(
      //       new Map(
      //         combined.map((obj) => [
      //           obj.title.trim().replace(/\r?\n/g, ""),
      //           obj,
      //         ])
      //       ).values()
      //     );
      //     dispatch(setShowRealTimeDataCard(true));
      //     dispatch(setFilteredDemos(uniqueDemos));
      //   }
      // }

      // === Message extraction for sequential display ===
      const answerMessages = [];

      // Extract main answer (priority order)
      let mainAnswer = res?.result?.response?.answer || res?.result?.response?.response ;

      // Build answerMessages: [mainAnswer, agent_connection, answer_2_with_links]
      if (mainAnswer) {
        answerMessages.push(mainAnswer);
      }

      const agentConnection = res?.agent_used?.trim();
      if (agentConnection) {
        // answerMessages.push(agentConnection);
         answerMessages.push(`${agentConnection}__${Date.now()}`);
      }

      // === Extract and dispatch suggested question ===
      const finalSuggestedQuestion = res?.suggested_question;
      dispatch(setSuggestedQuestion(finalSuggestedQuestion));

      // === Dispatch answerMessages for sequential rendering ===
      dispatch(setAnswerMessages(answerMessages));

    })
    .catch((err) => {
      console.error("Orchestrator API error:", err);
      dispatch(setAnswer("Sorry, I encountered an error. Please try again."));
    })
    .finally(() => {
      dispatch(setFilteredDemosLoading(false));
      dispatch(setFilteredShortsLoading(false));
    });
};

  const loadData = async (email) => {
    dispatch(setLoadingData(true));
    const [
      industries,
      demos,
      pocDemos,
      productDemos,
      productDemosByTechnology,
      videos,
      shorts,
      emails,
      shortNSweetDemos,
      tags,
      demoLabs,
      eventsKit,
    ] = await Promise.all([
      Services.loadIndustries(email),
      Services.loadDemos(email),
      Services.loadPocDemos(email),
      Services.loadProductDemos(email),
      Services.loadProductDemosByTechnology(email),
      Services.loadVideos(email),
      Services.loadShorts(email),
      Services.loadEmails(email),
      Services.loadShortNSweetDemos(email),
      Services.getTags(email),
      Services.loadDemoLabs(email),
      Services.loadEventsKit(email),
    ]);

    const filteredEmails = emails.map((e) => ({
      ...e,
      emails: e.emails.filter((em) => em.isHidden === false),
    }));
    const updatedDemoLabs = demoLabs.map((lab) => {
      switch (lab.id) {
        case 6:
          return { ...lab, shortLink: "/sqldatabaseworkshop" }; // this will overwrite earlier one
        case 4:
          return { ...lab, shortLink: "/mordernanalytics" };
        case 5:
          return { ...lab, shortLink: "/fabricdatafactory" };
        case 2:
          return { ...lab, shortLink: "/AnalyticsMIDP" };
        case 7:
          return { ...lab, shortLink: "/Modernizeyourdata" };
        default:
          return lab;
      }
    });
    dispatch(setEmails(filteredEmails));
    dispatch(setIndustries(industries));
    dispatch(setDemos(demos));
    dispatch(setPocDemos(pocDemos));
    dispatch(setProductDemos(productDemos));
    dispatch(setProductDemosByTechnology(productDemosByTechnology));
    dispatch(setTags(tags));
    dispatch(setLoadingData(false));
    dispatch(setLoadedData(true));
    dispatch(setShorts(shorts));
    dispatch(setVideos(videos));
    dispatch(setShortNSweetDemos(shortNSweetDemos));
    dispatch(setDemoLabs(updatedDemoLabs));
    dispatch(setEventsKit(eventsKit));
    await getLikedDemos();
  };

  const updateFavorite = async (demoId, type, isLiked) => {
    switch (type) {
      case 3:
        productDemos = productDemos.map((obj) =>
          obj.id === demoId ? { ...obj, isLiked: isLiked } : obj,
        );
        formattedProductDemos = productDemos
          ?.sort((a, b) => a?.orderBy - b?.orderBy)
          ?.map((d) => {
            return {
              id: d?.id,
              description: d?.description,
              mediaLink: d?.mediaLink,
              title: d?.title,
              links: d?.links,
              isFavorite: d?.isFavorite,
              isLiked: d?.isLiked,
              launchDate: d?.launchDate,
              sequence: d?.sequence,
              isHidden: d?.isHidden,
              previewVideo: d?.previewVideo,
              previewVideoThumbnail: d?.previewVideoThumbnail,
              shortLink: d?.shortLink,
              type: 3,
            };
          });
        dispatch(setProductDemos(productDemos));
        break;
      case 1:
        demos = demos.map((obj) =>
          obj.id === demoId ? { ...obj, isLiked: isLiked } : obj,
        );
        formattedDemos = demos
          ?.sort((a, b) => a?.orderBy - b?.orderBy)
          ?.map((d) => ({
            id: d?.id,
            description: d?.popover?.body,
            mediaLink: d?.thumbnailLink,
            title: d?.label,
            links: Object.values(getDemoLinks(2, d)).map((v) => ({
              title: v.name,
              url: v.value,
            })),
            isFavorite: d?.isFavorite,
            isLiked: d?.isLiked,
            launchDate: d?.launchDate,
            sequence: d?.sequence,
            isHidden: d?.isHidden,
            previewVideo: d?.previewVideo,
            previewVideoThumbnail: d?.previewVideoThumbnail,
            shortLink: d?.shortLink,
            type: 1,
          }));
        dispatch(setDemos(demos));
        break;
      case 2:
        pocDemos = pocDemos.map((obj) =>
          obj.id === demoId ? { ...obj, isLiked: isLiked } : obj,
        );
        formattedPocs = pocDemos
          ?.sort((a, b) => a?.orderBy - b?.orderBy)
          ?.map((d) => {
            return {
              id: d?.id,
              description: d?.popover?.body,
              mediaLink: d?.thumbnailLink,
              title: d?.label,
              links: Object.values(getDemoLinks(1, d)).map((v) => ({
                title: v.name,
                url: v.value,
              })),
              isFavorite: d?.isFavorite,
              isLiked: d?.isLiked,
              launchDate: d?.launchDate,
              sequence: d?.sequence,
              isHidden: d?.isHidden,
              shortLink: d?.shortLink,
              previewVideo: d?.previewVideo,
              previewVideoThumbnail: d?.previewVideoThumbnail,
              type: 2,
            };
          });
        dispatch(setPocDemos(pocDemos));
        break;
      default:
        break;
    }
    await getLikedDemos();
  };

  return (
    <DemosContext.Provider
      value={{
        messages,
        setMessages,
        searchDemos,
        getFavoriteDemos,
        getLikedDemos,
        searchDemosViaOpenAI,
        searchShorts,
        searchShortsOpenAI,
        searchViaOrchestrator,
        getTaggedDemos,
        updateFavorite,
        loadData,
        hardCoded,
      }}
    >
      {children}
    </DemosContext.Provider>
  );
};

export const DemosContext = createContext();
export default DemosContextProvider;
