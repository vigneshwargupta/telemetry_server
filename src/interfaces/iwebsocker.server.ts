import { Server as HttpServer } from "http";
import { IWebSocketMessage } from "./iwebsocket.message";


export interface IWebSocketServer {
    connectToWebSocket(httpServer: HttpServer ): void;
    sendMessage(message: IWebSocketMessage): void;
  }
