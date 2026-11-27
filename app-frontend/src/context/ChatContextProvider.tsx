"use client";
import { USER_ACTIVE_STATUS } from "@/app/all_chats/constants";
import { SocketContext } from "@/components/SocketProvider";
import {
  createContext,
  Dispatch,
  ReactElement,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";

type ChatObject = { [key: string]: unknown };
interface ChatContextType {
  currentChat: ChatObject | null;

  setCurrentChat: Dispatch<SetStateAction<ChatObject | null>>;
}

export const ChatContext = createContext<ChatContextType>({
  currentChat: null,
  setCurrentChat: () => {},
});

const ChatContextProvider = ({ children }: { children: ReactElement }) => {
  const { userActiveStatus } = useContext(SocketContext);
  const [currentChat, setCurrentChat] = useState<ChatObject | null>(null);

  // sync status from socket context to the currentChat object
  // to have chat specific details at one place
  useEffect(() => {
    if (userActiveStatus) {
      setCurrentChat((prev: any) => {
        if (!prev) return {};

        const userStatus =
          userActiveStatus.get(prev._id as string)?.userStatus || 0;
        return {
          ...prev,
          userStatus: USER_ACTIVE_STATUS[userStatus as number],
        };
      });
    }
  }, [userActiveStatus]);

  return (
    <ChatContext.Provider value={{ currentChat, setCurrentChat }}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContextProvider;
