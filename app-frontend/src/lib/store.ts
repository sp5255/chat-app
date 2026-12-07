import authReducer from "@/lib/features/auth/authSlice";
import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./features/chats/chatSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      chats: chatReducer
    },
  });
};
