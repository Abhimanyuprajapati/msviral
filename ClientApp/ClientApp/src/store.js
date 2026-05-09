import { configureStore } from '@reduxjs/toolkit';
import { userReducer, demoReducer, navReducer, filterReducer, chatReducer } from './slices';
export const store = configureStore({
  reducer: {
    user: userReducer,
    demo: demoReducer,
    nav: navReducer,
    filter: filterReducer,
    chat: chatReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});
