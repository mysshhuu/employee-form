import { configureStore } from "@reduxjs/toolkit";
import formReducer from "../features/formSlice";
import themeReducer from "../features/themeSlice";

export const store = configureStore({
  reducer: {
    employee: formReducer,
    theme: themeReducer
  }
});
