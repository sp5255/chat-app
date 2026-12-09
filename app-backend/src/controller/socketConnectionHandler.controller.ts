import { log } from "console";
import type { IncomingMessage } from "http";
import { Types } from "mongoose";
import type Stream from "stream";
import type { Server, WebSocket } from "ws";

import { SOCKET_EVENTS } from "@/constants/socketEvents";
import { decodeJwtToken } from "@/middleware/auth.middleware";
import {
  getConversationById,
  getConversationByUser,
} from "@/services/conversation.service";
import { createMessage } from "@/services/message.service";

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

interface ConversationInterface {
  participants: Types.ObjectId[];
  createAt: NativeDate;
  isDeleted: boolean;
  name?: string | null;
  lastMessage?: Types.ObjectId | null;
  _id: Types.ObjectId;
}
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
  const getChatUserStatus = (conversation: any) => {
    return conversation?.participants.find(
      (user: string) =>
        user.toString() !== currentUser.id && activeUsers.has(user.toString()),
    )
      ? 1
      : 0;
  };

  console.log({ type });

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
          payload: {
            conversationId: payload._id,
            status: "OK",
            userStatus: getChatUserStatus(conversation),
          },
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
          timeStamp: payload.createAt,
        });

      break;

    case SOCKET_EVENTS.MESSAGE_RECEIVED:
      break;
    case SOCKET_EVENTS.USER_ACTIVE:
      // get all conversation for the current/logged in user
      const allConversations = await getConversationByUser({
        participants: [currentClientSocket.user.id],
      });

      // notify the participants to the chats the logged in user have
      allConversations.forEach((conversation) => {
        conversation.participants.forEach((participantId) => {
          const userId = participantId.toString();
          if (userId !== currentUser.id && activeUsers.has(userId)) {
            activeUsers.get(userId)?.send(
              JSON.stringify({
                type: SOCKET_EVENTS.USER_ACTIVE,
                payload: {
                  userId: currentUser.id,
                  userStatus: payload.userStatus,
                  conversationId: conversation._id,
                },
              }),
            );
          }
        });
      });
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
  // close the old socket connection since we're storing only 1 instance ws per user,
  // so if there are multiple socket connection opened, close the old ones
  if (activeUsers.has(ws.user?.id)) {
    console.log("NEW SOCKET CONN...");
    const storedWS = activeUsers.get(ws.user.id) as WebSocket;
    if (storedWS !== ws) storedWS.close(1000, "Replaced by new connection");
  }

  ws.on("error", console.error);
  ws.on("close", (code: Number, reason: Buffer) => {
    console.log("SOCKET_DISCONNECTED...", code, reason.toString("utf8"));

    // delete user from active user tracking when working/newely created socket closed
    if (activeUsers.get(ws.user.id) === ws) {
      activeUsers.delete(ws.user.id);

      // emit event for offline status
      ws.emit(
        "message",
        JSON.stringify({
          type: SOCKET_EVENTS.USER_ACTIVE,
          payload: { userStatus: 0 },
        }),
      );
    }
  });

  // get user from current websocket client and add it to the active user map
  // to keep track of ws client of particular user. - update the newly open socket connection for that user
  if (ws.user?.id) {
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
  // emit event for user ( loggedin ) for online status
  if (ws.user?.id && activeUsers.has(ws.user?.id)) {
    ws.emit(
      "message",
      JSON.stringify({
        type: SOCKET_EVENTS.USER_ACTIVE,
        payload: { userStatus: 1 },
      }),
    );
  }
};
