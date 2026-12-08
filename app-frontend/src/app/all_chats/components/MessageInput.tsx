import { SOCKET_EVENTS } from "@/app/all_chats/constants";
import { SocketContext } from "@/components/SocketProvider";
import { getCurrentChat } from "@/slices/features/chats/chatSlice";
import { IconButton } from "@mui/material";
import { useActionState, useCallback, useContext } from "react";
import { CgAttachment } from "react-icons/cg";
import { RiSendInsLine } from "react-icons/ri";
import { useSelector } from "react-redux";

const MessageInput = ({ user }: { user: { _id: string } }) => {
  const currentChat = useSelector(getCurrentChat);
  const { socket, sendMessageHandler } = useContext<any>(SocketContext);

  const handleSendMessage = useCallback(
    (_, actionPayload: FormData) => {
      console.log("handle send message : ", actionPayload);
      const formData = actionPayload;
      const message: string = formData.get("message") as string;
      if (message?.length <= 0) return;
      socket.send(
        JSON.stringify({
          type: SOCKET_EVENTS.MESSAGE_SEND,
          payload: {
            content: message,
            chatId: currentChat?._id,
            senderId: user?._id,
            createdAt: new Date().toJSON(),
          },
        }),
      );
      sendMessageHandler({
        content: message,
        chatId: currentChat?._id,
        senderId: user?._id,
        createdAt: new Date().toJSON(),
      });
    },
    [currentChat?._id, sendMessageHandler, socket, user?._id],
  );

  const [state, formAction, isPending] = useActionState(
    handleSendMessage,
    null,
  );
  return (
    <form action={formAction}>
      <div className="flex gap-2 px-2 mx-4 py-2 bg-surface border items-center rounded-lg border-border">
        <CgAttachment className="text-text-secondary" />
        <div className="flex-1 bg-surface rounded-2xl text-sm">
          <input
            type="text"
            placeholder="Type a message here..."
            className="outline-none flex-1 bg-inherit w-full"
            name="message"
          />
        </div>
        <IconButton className="bg-primary! max-h-fit" type="submit">
          <RiSendInsLine className="fill-white" size={16} />
        </IconButton>
      </div>
    </form>
  );
};

export default MessageInput;
