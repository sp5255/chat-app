import { SocketProvider } from "@/components/SocketProvider";
import Toast from "@/components/Toast";
import ChatContextProvider from "@/context/ChatContextProvider";
import { fetchUtil } from "@/lib/fetch-utility";
import Chat from "./components/Chat";
import Messages from "./components/MessagesSection";
import ChatListWrapper from "@/app/all_chats/components/ChatListWrapper";
import ServerChatList from "@/app/all_chats/components/ServerChatList";

const AllChats = async () => {
  return (
    <SocketProvider>
      <ChatContextProvider>
        <div className="flex h-[calc(100vh-65px)]">
          <aside className="overflow-y-auto max-h-screen relative scrollbar-hide max-w-md w-full flex flex-col gap-0.5 px-2 py-0.5 bg-surface">
            <ChatListWrapper>
              <ServerChatList />
            </ChatListWrapper>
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
