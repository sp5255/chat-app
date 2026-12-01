"use client";
import { Avatar, Badge, Typography } from "@mui/material";

import { useChat } from "@/hooks/useChat";
import { stringToColor } from "@/lib/avatarString";

const Chat = ({ chatData }) => {
  const { name, lastMessage, lastMessageTimeStamp } = { ...chatData };

  const { handleChatClick, currentChatUserStatus, currentChat } =
    useChat(chatData);

  const [firstName, lastName] = name?.split(" ") || [];

  return (
    <div
      className={`flex gap-2 p-2.5 w-full items-center hover:bg-surface-hover hover:cursor-pointer hover:transition-colors rounded-lg ${currentChat?._id === chatData?._id ? "bg-surface-selected hover:bg-surface-selected-hover" : ""}`}
      onClick={() => handleChatClick(chatData)}
    >
      <Badge
        color="primary"
        variant="dot"
        overlap="circular"
        anchorOrigin={{
          vertical: "bottom",
        }}
        invisible={currentChatUserStatus !== "Online"}
      >
        <Avatar
          sx={{
            background: stringToColor(name?.toUpperCase()),
            height: 35,
            width: 35,
          }}
        >
          {(firstName?.[0]?.toUpperCase() || "") +
            (lastName?.[0]?.toUpperCase() || "")}
        </Avatar>
      </Badge>
      <div className="flex-1">
        <div className="flex justify-between gap-1">
          <Typography variant="subtitle2" className="uppercase">
            {name}
          </Typography>
          <Typography variant="caption">{lastMessageTimeStamp}</Typography>
        </div>
        <div className="flex justify-between gap-1 ">
          <Typography
            variant="caption"
            className="last-message truncate max-w-72"
          >
            {lastMessage}
          </Typography>
          {/* <p className="message-status">{lastMessageStatus}</p> */}
        </div>
      </div>
    </div>
  );
};

export default Chat;
