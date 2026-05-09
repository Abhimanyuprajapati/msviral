import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedIndustries: [],
  technologies: [],
  demoType: [],
  showFilters: false,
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
  },
});

// Action creators are generated for each case reducer function
export const {
  setDemoType,
  setSelectedIndustries,
  setTechnologies,
  setShowFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
