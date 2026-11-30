import { stringToColor } from "@/lib/avatarString";
import { format } from "date-fns";

const Message = ({
  content,
  id,
  senderId,
  currentUser,
  participantUser,
  timestamp,
}: {
  content: string;
  id?: string;
  senderId: string;
  currentUser: any; // TODO: can use the some user interface or create one
  participantUser: string;
  timestamp: string;
}) => {
  const color = stringToColor(
    (senderId === currentUser?._id ? currentUser?.name : participantUser) || "",
  );
  return (
    <>
      <li
        className={` flex gap-2 items-end ${senderId === currentUser?._id ? "self-end flex-row-reverse" : ""}`}
      >
        <div
          className={`rounded-full w-1 h-1 text-[10px] flex items-center justify-center text-white p-2 font-semibold`}
          style={{ backgroundColor: color }}
        >
          {(senderId === currentUser?._id
            ? currentUser?.name
            : participantUser
          )?.toUpperCase()?.[0] || ""}
        </div>
        {/* bg-[linear-gradient(45deg,#7441e9,#c486ed)] */}
        <div
          className={` flex gap-2.5 max-w-96 w-fit px-3 py-2 rounded-xl font-thin text-sm hover:bg-surface-elevated hover:text-text-secondary ${senderId === currentUser?._id ? "bg-message-sent text-message-sent-text" : "bg-message-received text-message-received-text"}`}
        >
          <span>{content}</span>
          {timestamp && (
            <p className="text-xs self-end -mb-1.5 -mr-1">
              {format(timestamp, "p")}
            </p>
          )}
        </div>
      </li>
    </>
  );
};

export default Message;
