import Message from "@/models/message.model";

export const createMessage = async ({
  conversationId,
  message,
  senderId,
  timeStamp,
}: {
  conversationId: string;
  message: string;
  senderId: string;
  timeStamp?: any;
}) => {
  const messageToBeSaved = new Message({
    conversationId,
    message,
    senderId,
    timeStamp,
  });

  await messageToBeSaved.save();
};

export const getMessageByConversationId = async (conversationId: string) => {
  const query = await Message.find({ conversationId });
  return query;
};
