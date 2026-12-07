import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ChatType {
  _id: string;
  name: string;
  participants: string[];
}



const initialState : {
  chats: ChatType[], 
  currentChat: any
} = {
  chats: [],
  currentChat: {}
} 

const chatSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    addChats: (state, action: PayloadAction<ChatType>) => {
      state.chats.push(action.payload);
    },
  },
});

export const { addChats } = chatSlice.actions;

const chatReducer = chatSlice.reducer;
export default chatReducer;

export const getChatList = (state: any) => state.chats.chats;
