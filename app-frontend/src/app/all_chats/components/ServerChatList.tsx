import Chat from "@/app/all_chats/components/Chat";
import Toast from "@/components/Toast";
import { fetchUtil } from "@/lib/fetch-utility";

const getAllConversations = async () => {
  const data = await fetchUtil("http://localhost:5500/conversation/all");

  if (data.error) {
    return { ...data, error: data.error };
  }
  return { response: data };
};

const ServerChatList = async () => {
  const { response: chats, error } = await getAllConversations();

  if (error?.message) {
    return <Toast message={error?.message} />;
  }

  return (
    Array.isArray(chats) &&
    chats?.map((chat, Idx) => <Chat chatData={chat} key={chat?._id} />)
  );
};

export default ServerChatList;
