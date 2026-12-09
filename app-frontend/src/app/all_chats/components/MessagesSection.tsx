"use client";
import { useSelector } from "react-redux";
import { Avatar } from "@mui/material";
import { format } from "date-fns";
import { Fragment, useRef } from "react";

import Message from "@/app/all_chats/components/Message";
import MessageInput from "@/app/all_chats/components/MessageInput";
import { useMessages } from "@/hooks/useMessages";
import { stringToColor } from "@/lib/avatarString";
import { getUser } from "@/slices/features/auth/authSlice";
const MessagesSection = () => {
  const user = useSelector(getUser);
  const { messages, receivedMessages, currentChat, messagesContainerRef } =
    useMessages();

  const messageLastTimeStamp = useRef<string>(null);

  // const foundChat = chats.find((chat) => chat._id === currentChat?._id);

  // if (!foundChat) return <div>No messages</div>;

  if (!currentChat?._id) {
    return (
      <div className="flex flex-col justify-center items-center h-[inherit] gap-2 pb-1 ">
        <p>Open some conversation to see the messages</p>
        <p>Messages will appear here....</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col h-[inherit] pb-1">
        {currentChat?._id && (
          <>
            <div className="p-2 border-b-2 border-border flex items-center gap-2 bg-surface-tertiary">
              <Avatar
                sx={{
                  background: stringToColor(currentChat?.name?.toUpperCase()),
                  height: 35,
                  width: 35,
                }}
              >
                {currentChat?.name?.[0]?.toUpperCase()}
              </Avatar>
              <div>
                <p>{currentChat?.name?.toUpperCase()} </p>
                <p
                  className={`text-xs font-semibold ${currentChat?.userStatus === "Online" ? "text-online " : ""}`}
                >
                  {currentChat?.userStatus === "Online" && (
                    <span className="h-1.5 w-1.5 inline-block align-middle mr-1 bg-online rounded-full" />
                  )}
                  {currentChat?.userStatus}
                </p>
              </div>
            </div>
          </>
        )}
        <div
          className={`overflow-y-auto scrollbar-none px-4 flex-1 pt-2 pb-5 ${messages?.length <= 0 && receivedMessages.length <= 0 && "flex items-center justify-center"}`}
          ref={messagesContainerRef}
        >
          {messages?.length <= 0 && receivedMessages.length <= 0 && (
            <div className="flex flex-col items-center justify-center">
              <p> No messages! </p>
              <p> Start conversation...</p>
            </div>
          )}

          <ul className="flex flex-col gap-3 ">
            {messages?.map((message, idx) => {
              const renderDate = () => {
                if (
                  format(message.timestamp, "PP") !==
                  messageLastTimeStamp.current
                ) {
                  messageLastTimeStamp.current = format(
                    message.timestamp,
                    "PP",
                  );
                  return (
                    <div className="flex justify-center my-2">
                      <p className="bg-date-separator-bg text-date-separator-text font-semibold px-3 py-1 text-xs rounded-full border border-date-separator-border">
                        {format(message.timestamp, "MMMM dd, uuuu")}
                      </p>
                    </div>
                  );
                }
              };

              return (
                <Fragment key={message?._id}>
                  {renderDate()}
                  <Message
                    content={message.message}
                    senderId={message.senderId}
                    currentUser={user}
                    participantUser={currentChat?.name}
                    timestamp={message.timestamp}
                  />
                </Fragment>
              );
            })}
            {receivedMessages.map((message, index) => {
              const renderDate = () => {
                if (
                  message.createdAt &&
                  format(message.createdAt, "PP") !==
                    messageLastTimeStamp.current
                ) {
                  messageLastTimeStamp.current = format(
                    message.createdAt,
                    "PP",
                  );
                  return (
                    <div className="flex justify-center my-2">
                      <p className="bg-date-separator-bg text-date-separator-text font-medium px-3 py-1 text-sm rounded-md border border-date-separator-border">
                        {format(message.createdAt, "PP")}
                      </p>
                    </div>
                  );
                }
              };
              return (
                <Fragment key={message?._id || index * Math.random()}>
                  {renderDate()}
                  <Message
                    content={message.content}
                    senderId={message.senderId}
                    currentUser={user}
                    participantUser={currentChat?.name}
                    timestamp={message.createdAt}
                  />
                </Fragment>
              );
            })}
          </ul>
        </div>
        {currentChat?._id && <MessageInput user={user} />}
      </div>
    </>
  );
};

export default MessagesSection;
