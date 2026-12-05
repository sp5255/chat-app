import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ChatType {
  _id: string;
  name: string;
  participants: string[];
}
const initialState: ChatType[] = [];

const chatSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    addChats: (state, action: PayloadAction<ChatType>) => {
      state.push(action.payload);
    },
  },
});

export const { addChats } = chatSlice.actions;

export default chatSlice.reducer;

export const getChatList = (state: any) => state.chats;
