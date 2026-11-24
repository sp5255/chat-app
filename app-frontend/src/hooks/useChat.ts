import { SOCKET_EVENTS } from "@/app/all_chats/constants";
import { SocketContext } from "@/components/SocketProvider";
import { ChatContext } from "@/context/ChatContextProvider";
import { useCallback, useContext, useEffect } from "react";

export const useChat = () => {
  const { socket } = useContext(SocketContext);
  const { currentChat, setCurrentChat } = useContext(ChatContext);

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

  return { handleChatClick, currentChat };
};
