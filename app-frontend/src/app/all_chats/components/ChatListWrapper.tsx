"use client";

import { getChatList } from "@/lib/features/chats/chatSlice";
import { ReactElement } from "react";
import { useSelector } from "react-redux";
import Chat from "./Chat";

const ChatListWrapper = ({ children }: { children: ReactElement }) => {
  const chats = useSelector(getChatList);
  return (
    <>
      {Array.isArray(chats) &&
        chats
          ?.toReversed()
          ?.map(({ data }, Idx) => <Chat chatData={data} key={data?._id} />)}
      {children}
    </>
  );
};

export default ChatListWrapper;
