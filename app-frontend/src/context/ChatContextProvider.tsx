"use client";
import {
  createContext,
  Dispatch,
  ReactElement,
  SetStateAction,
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
  const [currentChat, setCurrentChat] = useState<ChatObject | null>(null);

  return (
    <ChatContext.Provider value={{ currentChat, setCurrentChat }}>
      {children}
    </ChatContext.Provider>
  );
};

export default ChatContextProvider;
