import { SOCKET_EVENTS } from "@/app/all_chats/constants";
import { SocketContext } from "@/components/SocketProvider";
import { disconnectSocket } from "@/config/socket";
import { ChatContext } from "@/context/ChatContextProvider";
import { fetchUtil } from "@/lib/fetch-utility";
import { useSession } from "next-auth/react";
import { useCallback, useContext, useEffect, useRef, useState } from "react";

const getChatMessages = async (conversationId: string) => {
  const data = await fetchUtil(
    "http://localhost:5500/messages/" + conversationId,
  );

  return data;
};

export const useMessages = () => {
  const { data: sessionData }: { data: any } = useSession();

  const { setMessageReceivedHandler, setSendMessageHandler } =
    useContext<any>(SocketContext);
  const { currentChat } = useContext<any>(ChatContext);

  const [messages, setMessages] = useState<any[]>([]);
  const [receivedMessages, setReceivedMessages] = useState<any[]>([]);

  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const SendMessageEventHandler = useCallback((message: any) => {
    console.log("received msg : ", message);
    setReceivedMessages((prev) => [...prev, message]);
  }, []);

  const receiveMessageEventHandler = useCallback((data: any) => {
    console.log("roomMessage:receive ...", data);
    if (!data) return;
    setReceivedMessages((prev) => [...prev, data]);
  }, []);

  const authErrorHandler = useCallback((msg: any) => {
    console.log("auth error: socket...Please reload page", msg);
  }, []);

  // TODO: can we use use() function to get the messages here
  // Also can we use getChatMessages without server action.

  // TODO: else have some util/commong function and check if we can move over the below pattern
  useEffect(() => {
    (async () => {
      if (currentChat?._id && sessionData?.backendAccessToken) {
        const data = await getChatMessages(currentChat._id);
        setMessages(data?.messages);
        setReceivedMessages([]);
      }
    })();
  }, [currentChat?._id, sessionData?.backendAccessToken]);

  // auto scroll to newer messages, when opening the chat or when having chat
  useEffect(() => {
    if (messages.length > 0 || receivedMessages.length > 0)
      messagesContainerRef.current?.scrollTo({
        top: messagesContainerRef.current.scrollHeight * 60,
        behavior: "smooth",
      });
  }, [messages.length, receivedMessages.length]);

  useEffect(() => {
    setMessageReceivedHandler(receiveMessageEventHandler);
    setSendMessageHandler(SendMessageEventHandler);
  }, [
    SendMessageEventHandler,
    receiveMessageEventHandler,
    setMessageReceivedHandler,
    setSendMessageHandler,
  ]);

  return {
    messages,
    receivedMessages,
    currentChat,
    messagesContainerRef,
  };
};
