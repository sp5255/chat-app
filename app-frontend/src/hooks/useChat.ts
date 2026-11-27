import { SOCKET_EVENTS, USER_ACTIVE_STATUS } from "@/app/all_chats/constants";
import { SocketContext } from "@/components/SocketProvider";
import { ChatContext } from "@/context/ChatContextProvider";
import { useCallback, useContext, useEffect } from "react";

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
  const { userActiveStatus, resetUserActiveStatus } = useContext(SocketContext);
  const { currentChat, setCurrentChat } = useContext(ChatContext);

  const currentChatUserStatus = userActiveStatus?.has(chat?._id)
    ? USER_ACTIVE_STATUS[
        (userActiveStatus?.get(chat?._id as string)?.userStatus as number) || 0
      ]
    : chat?.userStatus;

  const handleChatClick = useCallback(
    (chatData: any) => {
      // TODO: Show toast message here
      if (!socket) return {};
      if (chatData?._id === currentChat?._id) return; // return if clicking same chat/conversation again & again

      setCurrentChat((prevChat: any) => {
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
        return chatData;
      });
    },
    [currentChat?._id, setCurrentChat, socket],
  );

  return { handleChatClick, currentChat, currentChatUserStatus };
};
