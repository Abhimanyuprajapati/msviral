import { configureStore } from '@reduxjs/toolkit';
import { userReducer, demoReducer, navReducer, filterReducer } from './slices';
export const store = configureStore({
  reducer: {
    user: userReducer,
    demo: demoReducer,
    nav: navReducer,
    filter: filterReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});
