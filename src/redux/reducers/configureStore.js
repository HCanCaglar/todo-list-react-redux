// src/redux/reducers/configureStore.js
import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./index";

// RTK includes redux-thunk by default
export default function setupStore() {
  return configureStore({
    reducer: rootReducer,
    // Optional: enable Redux DevTools (default in dev mode)
    devTools: process.env.NODE_ENV !== "production",
  });
}
