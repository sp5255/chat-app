"use client";
import { Avatar, Badge, Fab, Modal, Typography } from "@mui/material";
import { useState } from "react";
import { LuMessageSquarePlus } from "react-icons/lu";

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

const NewParticipatnModal = ({ open, handleClose }) => {
  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </div>
      </Modal>
    </>
  );
};

export const NewChatButton = () => {
  const [openParticipantsModal, setParticipantsModal] = useState(false);

  return (
    <>
      <NewParticipatnModal
        open={openParticipantsModal}
        handleClose={() => setParticipantsModal(false)}
      />
      <Fab
        color="secondary"
        aria-label="add"
        sx={{ position: "absolute", bottom: 32, right: 32 }}
        onClick={() => setParticipantsModal(true)}
      >
        <LuMessageSquarePlus size={26} />
      </Fab>
    </>
  );
};
