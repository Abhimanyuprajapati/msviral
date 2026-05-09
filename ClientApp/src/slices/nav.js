import { createSlice } from '@reduxjs/toolkit';

export const navSlice = createSlice({
  name: 'nav',
  initialState: {
    selectedMenuItem: null,
    displaySubmenu: false,
    defaultActive: null,
  },
  reducers: {
    setSelectedMenuItem: (state, action) => {
      state.selectedMenuItem = action.payload;
    },
    setDisplaySubmenu: (state, action) => {
      state.displaySubmenu = action.payload;
    },
    setDefaultActive: (state, action) => {
      state.defaultActive = action.payload;
    },
  },
});

export const {
  setSelectedMenuItem,
  setDisplaySubmenu,
  setDefaultActive,
} = navSlice.actions;

export const selectNav = (state) => state.nav;

export default navSlice.reducer;