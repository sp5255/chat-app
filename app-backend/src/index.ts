import cors from "cors";
import express, { type Request, type RequestHandler } from "express";
import "module-alias/register";
import { createServer } from "node:http";
import { WebSocketServer, WebSocket } from "ws";

import {
  serverUpgradeListener,
  webSocketConnectionHandler,
} from "@/controller/socketConnectionHandler.controller";
import { verifyToken } from "@/middleware/auth.middleware";
import userAuthRoutes from "@/routes/auth.route";
import conversationRoute from "@/routes/conversation.route";
import helloWorldRoute from "@/routes/hello-world.route";
import messagesRoute from "@/routes/message.route";
import userRoutes from "@/routes/users.route";
import makeDBConnection from "@/services/connectDB.service";
import "dotenv/config";

// const bcrypt = require("bcrypt");

const PORT = process.env.PORT || 5500;
const app = express();
const activeSocketUsers = new Map<string, WebSocket>();

interface User {
  id: string;
  email: string;
}

const appHttpServer = createServer(app);
const wss = new WebSocketServer({ noServer: true });

const logger: RequestHandler = (req, _, next) => {
  console.log(req.method, req.path);
  next();
};

app.use(cors());
app.use(express.json());
app.use(logger);
// app.use(cors)

app.use("/hello", helloWorldRoute);
app.use("/auth", userAuthRoutes);
app.use(verifyToken);

appHttpServer.on("upgrade", (req, socket, head) => {
  // console.log("request upgrade : ", req.url);
  serverUpgradeListener(wss, req, socket, head);
});

app.use("/user", userRoutes);

// attach activeSocketUsers to req, to access it in the converastion controller.
app.use(
  "/conversation",
  (req: any, res, next) => {
    try {
      req.activeSocketUsers = activeSocketUsers;
      next();
    } catch (e) {
      res.json({}).status(500);
    }
  },
  conversationRoute,
);

app.use("/messages", messagesRoute);

wss.on("connection", (ws: any, req: Request) => {
  webSocketConnectionHandler(ws, req, activeSocketUsers);
});

makeDBConnection()
  .then(() => {
    console.log("Connected to MongoDB");
    appHttpServer.listen(PORT, () => console.log(`listening at ${PORT}`));
  })
  .catch((e) => {
    console.log("Error while connecting to MongoDB : ", e);
  });

appHttpServer.on("close", () => {
  wss.close(() => {
    console.log("web socket connection closed");
  });
  console.log("Server has emitted the close event.");
});
