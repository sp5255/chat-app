import ChatList from "@/app/all_chats/components/ChatListWrapper";
import { SocketProvider } from "@/components/SocketProvider";
import Toast from "@/components/Toast";
import { fetchUtil } from "@/lib/fetch-utility";
import Messages from "./components/MessagesSection";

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
      <div className="flex h-[calc(100vh-65px)]">
        <aside className="overflow-y-auto max-h-screen relative scrollbar-hide max-w-md w-full flex flex-col gap-0.5 px-2 py-0.5 bg-surface">
          <ChatList chats={chats} />
        </aside>
        <section className="h-[inherit] flex-1 bg-background">
          <Messages />
        </section>
      </div>
    </SocketProvider>
  );
};

export default AllChats;
