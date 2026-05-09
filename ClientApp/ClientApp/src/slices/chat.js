import { createSlice } from '@reduxjs/toolkit';

let initialState = {
  filteredDemos: null,
};

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setChatFilteredDemos: (state, action) => {
      state.filteredDemos = action.payload;
    },
  },
});

export const { setChatFilteredDemos } = chatSlice.actions;

export default chatSlice.reducer;

