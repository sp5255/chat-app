import { stringToColor } from "@/lib/avatarString";
import { Avatar } from "@mui/material";
import { getServerSession } from "next-auth";
import { IoNotificationsOutline, IoSettingsOutline } from "react-icons/io5";
import { LuMessagesSquare } from "react-icons/lu";

import { getUserProfile } from "@/components/auth/util";
import { authOptions } from "@/config/nextAuthConfigOptions";

const TopNav = async () => {
  const session: any = await getServerSession(authOptions);
  const data = session.backendAccessToken ? await getUserProfile() : null;

  return (
    <nav className="flex justify-between px-4 bg-surface border-b border-border py-2">
      <div className="flex items-center gap-3">
        <div className="bg-primary text-white p-2 rounded-lg">
          <LuMessagesSquare size={24} />
        </div>
        <h2 className="text-xl font-medium text-text-primary">Connect</h2>
      </div>
      {session?.backendAccessToken && (
        <div className="flex items-center gap-3">
          <IoNotificationsOutline size={24} />
          <IoSettingsOutline size={24} />
          <div className="flex items-center gap-2 hover:bg-surface-secondary transition-colors rounded-4xl py-1 px-2">
            <Avatar
              sx={{
                background: stringToColor(data?.name),
              }}
            >
              {data?.name?.[0]?.toUpperCase()}
            </Avatar>
            <div>
              <p className="font-semibold text-sm">
                {data?.name?.[0]?.toUpperCase() + data?.name?.slice(1)}
              </p>
              <p className="text-xs text-online">Online</p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default TopNav;
