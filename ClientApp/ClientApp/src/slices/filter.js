import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedIndustries: [],
  technologies: [],
  demoType: [],
  showFilters: false,
  assets: [],
  businessProcesses: [],
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSelectedIndustries: (state, action) => {
      state.selectedIndustries = action.payload;
    },
    setTechnologies: (state, action) => {
      state.technologies = action.payload;
    },
    setDemoType: (state, action) => {
      state.demoType = action.payload;
    },
    setShowFilters: (state, action) => {
      state.showFilters = action.payload;
    },
    setAssets: (state, action) => {
      state.assets = action.payload;
    },
    setBusinessProcesses: (state, action) => {
      state.businessProcesses = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setDemoType,
  setSelectedIndustries,
  setTechnologies,
  setShowFilters,
  setAssets,
  setBusinessProcesses,
} = filterSlice.actions;

export default filterSlice.reducer;
