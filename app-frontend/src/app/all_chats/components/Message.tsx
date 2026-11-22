import { stringAvatar, stringToColor } from "@/lib/avatarString";
import { Avatar } from "@mui/material";

const Message = ({
  content,
  id,
  senderId,
  currentUser,
  participantUser,
}: {
  content: string;
  id?: string;
  senderId: string;
  currentUser: Object;
  participantUser: string;
}) => {
  const color = stringToColor(
    (senderId === currentUser?._id ? currentUser?.name : participantUser) || "",
  );
  return (
    <li
      className={` flex items-center gap-2 ${senderId === currentUser?._id ? "self-end flex-row-reverse" : ""}`}
    >
      <div
        className={`rounded-full w-1 h-1 text-sm flex items-center justify-center text-white p-3 font-medium`}
        style={{ backgroundColor: color }}
      >
        {(senderId === currentUser?._id
          ? currentUser?.name
          : participantUser
        )?.toUpperCase()?.[0] || ""}
      </div>

      <span
        className={`  max-w-96 w-fit px-3 py-2 rounded-xl ${senderId === currentUser?._id ? "bg-[linear-gradient(45deg,_#7441e9,_#c486ed)] text-white" : "bg-[#e7eff7]"}`}
      >
        {content}
      </span>
    </li>
  );
};

export default Message;
