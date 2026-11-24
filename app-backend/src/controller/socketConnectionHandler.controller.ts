import { SOCKET_EVENTS } from "@/constants/socketEvents";
import { decodeJwtToken } from "@/middleware/auth.middleware";
import { getConversationById } from "@/services/conversation.service";
import { createMessage } from "@/services/message.service";
import { log } from "console";
import type { IncomingMessage } from "http";
import type Stream from "stream";
import type { Server } from "ws";

export const serverUpgradeListener = (
  webSocketServer: Server,
  req: IncomingMessage,
  socket: Stream.Duplex,
  head: Buffer<ArrayBuffer>,
) => {
  try {
    const url = new URL(
      req.url as string,
      process.env.ENV === "development"
        ? "http://"
        : "https://" + req.headers.host,
    );

    const token = url.searchParams.get("token") as string;
    const decodedToken = decodeJwtToken(token);

    // Complete the WebSocket handshake and pass user data forward
    webSocketServer.handleUpgrade(req, socket, head, (ws: any) => {
      ws.user = { email: decodedToken.email, id: decodedToken.id };
      webSocketServer.emit("connection", ws, req);
    });
  } catch (e) {
    console.log("error upgarade:", e);
    socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
    socket.destroy();
  }
};

const socketMessageHandler = async ({
  type,
  payload,
  activeUsers,
  currentUser,
  currentClientSocket,
}: {
  type: string;
  payload: any;
  activeUsers: Map<string, WebSocket>;
  currentUser: any;
  currentClientSocket: any;
}) => {
  console.log("received: ", { type });

  switch (type) {
    case SOCKET_EVENTS.CHAT_ROOM_OPEN:
      // add chat/conversataion specific users/participants info to the ws client
      // it helps in getting actual pariticipant in that room
      const conversation = await getConversationById({
        conversationId: payload._id,
      });

      if (conversation) {
        currentClientSocket.activeChatId = payload._id;
        currentClientSocket.participants = conversation?.participants;
      }

      currentClientSocket.send(
        JSON.stringify({
          type: SOCKET_EVENTS.CHAT_ROOM_JOINED,
          payload: { conversationId: payload._id, status: "OK" },
        }),
      );

      break;

    case SOCKET_EVENTS.CHAT_ROOM_LEFT:
      // make the chat/conversation specific data unavailable
      currentClientSocket.activeChatId = null;
      currentClientSocket.participants = null;
      currentClientSocket.send(
        JSON.stringify({
          type: SOCKET_EVENTS.CHAT_ROOM_LEFT,
          payload: { conversationId: payload._id, status: "OK" },
        }),
      );
      break;

    case SOCKET_EVENTS.MESSAGE_SEND:
      log({ type, payload });

      // send messages to all the participants in that converstion ( got participants when room joined ) except the current user (sender)
      // currently 2 participant - but will support more than 2 also.

      currentClientSocket.participants?.forEach((userId: string) => {
        userId = userId.toString();
        if (userId !== currentUser.id && activeUsers.has(userId)) {
          activeUsers.get(userId)?.send(
            JSON.stringify({
              type: SOCKET_EVENTS.MESSAGE_RECEIVED,
              payload,
            }),
          );
        }
      });

      // saving messages to database, if message sent by a valid user in it's related chat
      if (currentClientSocket.participants?.includes(currentUser.id))
        createMessage({
          conversationId: currentClientSocket.activeChatId,
          message: payload.content,
          senderId: payload.senderId,
        });

      break;

    case SOCKET_EVENTS.MESSAGE_RECEIVED:
      log("message:received");
      break;

    default:
      log("unknown event type: ", type);
  }
};

export const webSocketConnectionHandler = (
  ws: any,
  req: IncomingMessage,
  activeUsers: Map<string, WebSocket>,
) => {
  ws.on("error", console.error);
  ws.on("close", (code: Number, reason: Buffer) => {
    // delete user from active user tracking when socket closed
    console.log("SOCKET_DISCONNECTED...", code, reason);
    activeUsers.delete(ws.user.id);
  });

  // get user from current websocket client and add it to the active user map
  // to keep track of ws client of particular user.
  if (ws.user?.id && !activeUsers.has(ws.user?.id)) {
    activeUsers.set(ws.user.id, ws);
  }
  console.log("SOCKET_CONNECTED...");

  // recieve messages from the client side
  ws.on("message", (data: string) => {
    const { type, payload } = JSON.parse(data);
    socketMessageHandler({
      type,
      payload,
      activeUsers,
      currentUser: ws.user,
      currentClientSocket: ws,
    });
  });
};
