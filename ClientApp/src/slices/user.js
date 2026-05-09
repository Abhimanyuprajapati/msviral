import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userDetails: {},
  accessToken: '',
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserDetails: (state, action) => {
      state.userDetails = action.payload;
    },
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setAccessToken, setUserDetails } = userSlice.actions;

export default userSlice.reducer;
