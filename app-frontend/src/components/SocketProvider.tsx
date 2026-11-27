"use client";
import { useSession } from "next-auth/react";
import { createContext, useCallback, useEffect, useRef, useState } from "react";

import { SOCKET_EVENTS } from "@/app/all_chats/constants";

const initSocket = (token: string): WebSocket | null => {
  console.log("token in socket init :", token);
  if (!token) return null;

  const socket = new WebSocket(
    `${process.env.NEXT_PUBLIC_NODE_URL}?token=${encodeURIComponent(token)}` as string,
  );
  return socket;
};

type UserActiveStatusType = Map<string, { [key: string]: string | number }>;
interface SocketContextType {
  socket: WebSocket | null;
  setMessageReceivedHandler: Function;
  setSendMessageHandler: Function;
  sendMessageHandler: Function;
  setUserActiveStatusHandler?: Function;
  userActiveStatus: UserActiveStatusType | null;
  resetUserActiveStatus?: Function;
}

export const SocketContext = createContext<SocketContextType>({
  socket: null as WebSocket | null,
  setMessageReceivedHandler: () => {},
  setSendMessageHandler: () => {},
  sendMessageHandler: () => {},
  setUserActiveStatusHandler: () => {},
  userActiveStatus: null,
  resetUserActiveStatus: () => {},
});

export const SocketProvider = ({ children }: { children: any }) => {
  const { data: sessionData }: { data: any; status: any } = useSession();
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const messageRecievedHandlerRef = useRef<Function>(() => {});
  const sendMessageHandlerRef = useRef<Function>(() => {});

  // Map < converstaionId : { userId, conversationId, userStatus, ...} >
  const [userActiveStatus, setUserActiveStatus] =
    useState<UserActiveStatusType>(() => new Map());

  const updateUserActiveStatus = useCallback(
    (
      prev: UserActiveStatusType,
      payload: { [key: string]: string | number },
    ) => {
      const updatedMap = new Map(prev);
      updatedMap.set(payload.conversationId as string, payload);
      return updatedMap;
    },
    [],
  );

  // create a socket and store in the state
  useEffect(() => {
    if (!socket) {
      const socketInstance = initSocket(sessionData?.backendAccessToken);
      setSocket(socketInstance);
    }
  }, [sessionData?.backendAccessToken, socket]);

  // add open, close event listeners to web socket
  useEffect(() => {
    if (!socket) return;
    socket.addEventListener("open", () => {
      console.log("SOCKET_CONNECTED..");
    });

    socket.addEventListener("close", () => {
      console.log("SOCKET_DISCONNECTED..");
    });

    return () => socket.close(); // close socket connection on unmount
  }, [socket]);

  useEffect(() => {
    if (!socket) return;

    // recieve socket messages ( from server )
    socket.addEventListener("message", (event) => {
      const { type, payload } = JSON.parse(event.data);
      console.log({ type, payload });

      switch (type) {
        case SOCKET_EVENTS.CHAT_ROOM_JOINED:
          setUserActiveStatus((prev) => updateUserActiveStatus(prev, payload));
          break;

        case SOCKET_EVENTS.MESSAGE_RECEIVED:
          messageRecievedHandlerRef.current?.(payload);
          break;

        case SOCKET_EVENTS.USER_ACTIVE:
          setUserActiveStatus((prev) => updateUserActiveStatus(prev, payload));

          break;
        default:
          console.log("UNKNOWN_EVENT_TYPE", { type, payload });
      }
    });
  }, [socket, updateUserActiveStatus]);

  return (
    <SocketContext.Provider
      value={{
        socket,
        setMessageReceivedHandler: (handler: Function) =>
          (messageRecievedHandlerRef.current = handler),
        setSendMessageHandler: (handler: Function) =>
          (sendMessageHandlerRef.current = handler),
        sendMessageHandler: sendMessageHandlerRef.current,
        userActiveStatus,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
