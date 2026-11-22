"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BiLogInCircle, BiSolidChat } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { TbLogin2, TbLogout2, TbSettingsFilled } from "react-icons/tb";

const TABS = {
  chats: "/all_chats",
  setting: "/settings",
  logout: "Logout",
  login: "/login",
};
const Sidenav = () => {
  const pathname = usePathname();
  const { data: sessionData }: { data: any; status: any } = useSession();

  return (
    <nav className=" h-full fixed flex flex-col justify-between px-4 py-6 shadow">
      <header className="space-y-5">
        <FaUser size={"20px"} color="#73787b" className="mb-12" />
        <Link href={TABS.chats}>
          <BiSolidChat
            size={"20px"}
            color={pathname === TABS.chats ? "#006dff" : "#73787b"}
          />
        </Link>
        {/* saved messages */}
      </header>
      <footer className="space-y-5">
        <Link href={TABS.setting}>
          <TbSettingsFilled
            size={"20px"}
            color={pathname === TABS.setting ? "#006dff" : "#73787b"}
          />
        </Link>
        {!sessionData?.backendAccessToken ? (
          <Link href={TABS.login} className="inline-block">
            <TbLogin2
              size={20}
              color={pathname === TABS.login ? "#006dff" : "#73787b"}
            />
          </Link>
        ) : (
          <TbLogout2
            size={20}
            color={pathname === TABS.logout ? "#006dff" : "#73787b"}
            onClick={() => signOut()}
          />
        )}
      </footer>
    </nav>
  );
};

export default Sidenav;
