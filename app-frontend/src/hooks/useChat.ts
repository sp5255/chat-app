import { SocketContext } from "@/components/SocketProvider";
import { AppDispatch } from "@/lib/store";
import {
  getCurrentChat,
  switchAndUpdateChat,
} from "@/slices/features/chats/chatSlice";
import { useCallback, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";

interface ChatType {
  participants: string[];
  createAt: Date;
  isDeleted: boolean;
  name?: string | null;
  lastMessage?: string | null;
  _id: string;
  userStatus: string;
}

export const useChat = (chat: ChatType) => {
  const { socket } = useContext(SocketContext);
  const currentChat = useSelector(getCurrentChat);
  const dispatch = useDispatch<AppDispatch>();

  const handleChatClick = useCallback(
    (chatData: any) => {
      // TODO: Show toast message here
      if (!socket) return {};
      if (chatData?._id === currentChat?._id) return; // return if clicking same chat/conversation again & again

      dispatch(switchAndUpdateChat(chatData, socket));
    },
    [currentChat?._id, dispatch, socket],
  );

  return { handleChatClick, currentChat };
};
