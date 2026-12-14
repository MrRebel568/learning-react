import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counterSilce";
import authReducer from "../features/authSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
  },
});
