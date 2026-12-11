import { SOCKET_EVENTS } from "@/app/all_chats/constants";
import { AppDispatch, RootState } from "@/lib/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type UserStatusType = "Online" | "Offline";

export interface ChatType {
  _id: string;
  name: string;
  participants: string[];
  userStatus?: UserStatusType;
}

interface chatSliceType {
  chats: ChatType[];
  currentChat: ChatType | null;
}

const initialState: chatSliceType = {
  chats: [],
  currentChat: null,
};

const chatSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    addChat: (state, action: PayloadAction<ChatType>) => {
      state.chats = [action.payload, ...state.chats];
    },

    setChatList: (state, action: PayloadAction<ChatType[]>) => {
      state.chats = action.payload;
    },
    
    // Chat that is currently opened/clicked
    setCurrentChat: (state, action: PayloadAction<{ _id: string }>) => {
      const openedCurrentChat = state.chats.find(
        (chat) => chat._id === action.payload._id,
      ) as ChatType;

      state.currentChat = openedCurrentChat;
    },

    setChatActiveStatus: (
      state,
      action: PayloadAction<{ chatId: string; userStatus: UserStatusType }>,
    ) => {
      if (state.chats.length <= 0) return;

      const chatData = action.payload;
      state.chats.forEach((chat) => {
        if (chat._id === chatData.chatId) chat.userStatus = chatData.userStatus;
      });
      if (chatData.chatId === state.currentChat?._id)
        state.currentChat.userStatus = chatData.userStatus;
    },
  },
});

export const { addChat, setCurrentChat, setChatActiveStatus, setChatList } =
  chatSlice.actions;
const chatReducer = chatSlice.reducer;
export default chatReducer;

// Plain Redux thunk
export const switchAndUpdateChat =
  (chatData: ChatType, socket: WebSocket) =>
  (dispatch: AppDispatch, getState: () => RootState) => {
    const state = getState();
    const prevChat = state.chats.currentChat;
    if (prevChat?._id && prevChat?._id !== chatData?._id)
      socket.send(
        JSON.stringify({
          type: SOCKET_EVENTS.CHAT_ROOM_LEFT,
          payload: prevChat,
        }),
      );

    socket.send(
      JSON.stringify({
        type: SOCKET_EVENTS.CHAT_ROOM_OPEN,
        payload: chatData,
      }),
    );

    dispatch(setCurrentChat(chatData));
  };

// Selectors
export const getChatList = (state: any) => state.chats.chats;
export const getCurrentChat = (state: RootState) => state.chats.currentChat;
export const getChatActiveStatus = (id: string) => (state: RootState) =>
  state.chats.chats.find((chat) => chat._id === id);
