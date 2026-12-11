"use client";

import {
  ChatType,
  getChatList,
  setChatList,
} from "@/slices/features/chats/chatSlice";
import { ReactElement, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Chat from "./Chat";

const ChatList = ({
  chats,
}: {
  children?: ReactElement;
  chats: ChatType[];
}) => {
  const dispatch = useDispatch();
  const chatList = useSelector(getChatList);

  useEffect(() => {
    if (chats.length <= 0) return;
    dispatch(setChatList(chats.toReversed()));

    return () => {
      dispatch(setChatList([]));
    };
  }, [chats, dispatch]);

  return (
    <>
      {Array.isArray(chatList) &&
        chatList?.map((chat) => <Chat chatData={chat} key={chat?._id} />)}
    </>
  );
};

export default ChatList;
