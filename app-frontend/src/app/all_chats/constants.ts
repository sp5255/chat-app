export const SOCKET_EVENTS = {
  CHAT_ROOM_OPEN: "chat_room:open",
  CHAT_ROOM_JOINED: "chat_room:joined",
  CHAT_ROOM_LEFT: "chat_room:left",
  MESSAGE_RECEIVED: "message:received",
  MESSAGE_SEND: "message:send",
  USER_TYPING: "user:typing",
  USER_ACTIVE: "user:active",
  AUTH_ERROR: "error:auth",
};

export const USER_ACTIVE_STATUS: { [key: number]: string } = {
  0: "Offline",
  1: "Online",
};
