import Toast from "@/components/Toast";
import ChatContextProvider from "@/context/ChatContextProvider";
import { fetchUtil } from "@/lib/fetch-utility";
import Chat, { NewChatButton } from "./components/Chat";
import Messages from "./components/MessagesSection";
import { SocketProvider } from "@/components/SocketProvider";

const getAllConversations = async () => {
  const data = await fetchUtil("http://localhost:5500/conversation/all");

  if (data.error) {
    return { ...data, error: data.error };
  }
  return { response: data };
};
const AllChats = async () => {
  const { response: chats, error } = await getAllConversations();

  if (error?.message) {
    return <Toast message={error?.message} />;
  }

  return (
    <SocketProvider>
      <ChatContextProvider>
        <div className="flex h-[calc(100vh-65px)]">
          <aside className="overflow-y-auto max-h-screen relative scrollbar-hide max-w-md w-full flex flex-col gap-0.5 px-2 py-0.5 bg-surface">
            {Array.isArray(chats) &&
              chats?.map((chat, Idx) => (
                <Chat chatData={chat} key={chat?._id} />
              ))}

            <NewChatButton />
          </aside>
          <section className="h-[inherit] flex-1 bg-background">
            <Messages />
          </section>
        </div>
      </ChatContextProvider>
    </SocketProvider>
  );
};

export default AllChats;
