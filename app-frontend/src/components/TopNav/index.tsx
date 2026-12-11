import { LuMessagesSquare } from "react-icons/lu";
import ProfileSection from "@/components/TopNav/ProfileSection";
import Search from "@/components/TopNav/Search";

const TopNav = async () => {
  return (
    <nav className="flex justify-between items-center px-4 bg-surface border-b border-border py-2 gap-4">
      <div className="flex items-center gap-3">
        <div className="bg-primary text-white p-2 rounded-lg">
          <LuMessagesSquare size={24} />
        </div>
        <h2 className="text-xl font-medium text-text-primary">Connect</h2>
      </div>
      <Search wrapperClassName="flex-1" />
      <div className="flex items-center gap-3">
        <ProfileSection />
      </div>
    </nav>
  );
};

export default TopNav;
