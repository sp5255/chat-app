import { LuMessagesSquare } from "react-icons/lu";
import ProfileSection from "@/components/TopNav/ProfileSection";

const TopNav = async () => {
  return (
    <nav className="flex justify-between px-4 bg-surface border-b border-border py-2">
      <div className="flex items-center gap-3">
        <div className="bg-primary text-white p-2 rounded-lg">
          <LuMessagesSquare size={24} />
        </div>
        <h2 className="text-xl font-medium text-text-primary">Connect</h2>
      </div>

      <div className="flex items-center gap-3">
        <ProfileSection />
      </div>
    </nav>
  );
};

export default TopNav;
