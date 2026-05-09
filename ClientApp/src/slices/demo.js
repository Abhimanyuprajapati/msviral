import { createSlice } from "@reduxjs/toolkit";
import BotAvatar from "../assets/images/bot_icon.png";
import UserAvatar from "../assets/images/user_icon.png";
import { getDemoLinks } from "../constants";

export const AUTHORS = [
  {
    id: "bot",
    avatarUrl: BotAvatar,
  },
  {
    id: "user",
    avatarUrl: UserAvatar,
  },
];

let initialState = {
  loadingData: false,
  loadedData: false,
  industries: null,
  productDemosByTechnology: null,
  demos: null,
  pocDemos: null,
  productDemos: [],
  videos: [],
  shorts: [],
  filteredDemos: null,
  filteredDemosLoading: false,
  filteredShortsLoading: false,
  favoriteDemos: [],
  likedDemos: [],
  filteredVideos: null,
  filteredShorts: null,
  searchTerm: "",
  emails: null,
  answer: "",
  isChatOpen: false,
  selectedShortsDemo: null,
  shortNSweetDemos: null,
  reloadSideBar: 0,
  tags: [],
  tagsByGroup: {},
  selectedTags: [],
  messages: [],
  formattedDemos: null,
  formattedPocs: null,
  formattedProductDemos: null,
  formattedShorts: null,
  demoLabs: null,
  eventsKit: null,
  wizardOpen: false,
  wizardSelection: {},
  wizardAnswer: "",
};

export const demoSlice = createSlice({
  name: "demo",
  initialState,
  reducers: {
    setLoadingData: (state, action) => {
      state.loadingData = action.payload;
    },
    setLoadedData: (state, action) => {
      state.loadedData = action.payload;
    },
    setIndustries: (state, action) => {
      if (action.payload?.length > 0) {
        const industries = [...action.payload];
        if (industries.length > 0) {
          const susDemos = industries
            .filter((i) => i.id === 6)[0]
            .demos.filter(
              (d) =>
                d.label.toLowerCase().includes("sustainability") ||
                d.label.includes("Microsoft Data & AI DREAM Demo")
            );

          industries.splice(4, 0, {
            id: 10,
            name: "Sustainability",
            demos: susDemos,
          });

          state.industries = industries;
        }
      }
    },
    setProductDemosByTechnology: (state, action) => {
      state.productDemosByTechnology = action.payload;
    },
    setDemos: (state, action) => {
      state.demos = action.payload;
      state.formattedDemos = action.payload
        .filter((d) => !d.isHidden)
        .sort((a, b) => a?.orderBy - b?.orderBy)
        .map((d) => ({
          id: d?.id,
          description: d?.popover?.body,
          mediaLink: d?.thumbnailLink,
          title: d?.label,
          links: Object.values(getDemoLinks(2, d)).map((v) => ({
            title: v.name,
            url: v.value,
          })),
          industryId: `industry${d?.industriesAndSolutionsId}`,
          isFavorite: d?.isFavorite,
          isLiked: d?.isLiked,
          launchDate: d?.launchDate,
          sequence: d?.sequence,
          isHidden: d?.isHidden,
          previewVideo: d?.previewVideo,
          previewVideoThumbnail: d?.previewVideoThumbnail,
          tags: d?.tags,
          type: 1,
          isTDM: d?.isTDM,
          isBDM: d?.isBDM,
          isSnackable: d?.isSnackable,
          isEndtoEnd: d?.isEndtoEnd,
          shortLink: d?.shortLink,
        }));
    },
    setPocDemos: (state, action) => {
      state.pocDemos = action.payload;
      state.formattedPocs = action.payload
        .filter((d) => !d.isHidden)
        .sort((a, b) => a?.orderBy - b?.orderBy)
        .map((d) => {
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
            industryId: `industry${d?.industriesAndSolutionsId}`,
            isLiked: d?.isLiked,
            launchDate: d?.launchDate,
            sequence: d?.sequence,
            isHidden: d?.isHidden,
            previewVideo: d?.previewVideo,
            previewVideoThumbnail: d?.previewVideoThumbnail,
            tags: d?.tags,
            type: 2,
            isTDM: d?.isTDM,
            isBDM: d?.isBDM,
            isSnackable: d?.isSnackable,
            isEndtoEnd: d?.isEndtoEnd,
            shortLink: d?.shortLink,
          };
        });
    },
    setProductDemos: (state, action) => {
      state.productDemos = action.payload;
      state.formattedProductDemos = action.payload
        .filter((d) => !d.isHidden)
        .sort((a, b) => a?.orderBy - b?.orderBy);
    },
    setVideos: (state, action) => {
      state.videos = action.payload;
    },
    setShorts: (state, action) => {
      state.shorts = action.payload;
      state.formattedShorts = action.payload
        .filter((d) => !d.isHidden)
        .sort((a, b) => a?.orderBy - b?.orderBy);
    },
    setFilteredDemos: (state, action) => {
      state.filteredDemos = action.payload;
    },
    setFilteredDemosLoading: (state, action) => {
      state.filteredDemosLoading = action.payload;
    },
    setFilteredShortsLoading: (state, action) => {
      state.filteredShortsLoading = action.payload;
    },
    setFavoriteDemos: (state, action) => {
      state.favoriteDemos = action.payload;
    },
    setLikedDemos: (state, action) => {
      state.likedDemos = action.payload;
    },
    setFilteredVideos: (state, action) => {
      state.filteredVideos = action.payload;
    },
    setFilteredShorts: (state, action) => {
      state.filteredShorts = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setEmails: (state, action) => {
      state.emails = action.payload;
    },
    setAnswer: (state, action) => {
      state.answer = action.payload;
    },
    setIsChatOpen: (state, action) => {
      state.isChatOpen = action.payload;
    },
    setSelectedShortsDemo: (state, action) => {
      state.selectedShortsDemo = action.payload;
    },
    setShortNSweetDemos: (state, action) => {
      state.shortNSweetDemos = action.payload;
    },
    setReloadSideBar: (state, action) => {
      state.reloadSideBar = action.payload;
    },
    setTags: (state, action) => {
      state.tags = action.payload;
      state.tagsByGroup = action.payload?.reduce((acc, item) => {
        const { category } = item;

        // Create an array for the category if it doesn't exist, and push the item
        acc[category] = (acc[category] || []).concat(item);

        return acc;
      }, {});
    },
    setSelectedTags: (state, action) => {
      state.selectedTags = action.payload;
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    setDemoLabs: (state, action) => {
      state.demoLabs = action.payload;
    },
    setEventsKit: (state, action) => {
      state.eventsKit = action.payload;
    },
    setWizardOpen: (state, action) => {
      state.wizardOpen = action.payload;
    },
    setWizardSelection: (state, action) => {
      state.wizardSelection = action.payload;
    },
    setWizardAnswer: (state, action) => {
      state.wizardAnswer = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setAnswer,
  setDemos,
  setEmails,
  setFavoriteDemos,
  setFilteredDemos,
  setFilteredDemosLoading,
  setFilteredShorts,
  setFilteredShortsLoading,
  setFilteredVideos,
  setIndustries,
  setIsChatOpen,
  setLikedDemos,
  setLoadedData,
  setLoadingData,
  setMessages,
  setPocDemos,
  setProductDemos,
  setProductDemosByTechnology,
  setReloadSideBar,
  setSearchTerm,
  setSelectedShortsDemo,
  setSelectedTags,
  setShortNSweetDemos,
  setShorts,
  setTags,
  setVideos,
  setShowNoDemos,
  setDemoLabs,
  setEventsKit,
  setWizardOpen,
  setWizardSelection,
  setWizardAnswer,
} = demoSlice.actions;

export default demoSlice.reducer;
