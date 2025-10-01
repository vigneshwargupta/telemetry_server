import { Server as HttpServer } from "http";
import { IWebSocketServer, IWebSocketMessage, ICache } from "./interfaces";
import * as WebSocket from "ws";
import { inject, injectable } from "inversify";
import { TYPES } from "./types/types";
import * as url from "url";

@injectable()
export class WebSocketServer implements IWebSocketServer {

  private wss: WebSocket.Server;
  private _userTokenIds: Array<any>;
  private _cache: ICache;

  public constructor(
    @inject(TYPES.WebsocketCache) cache: ICache
  ) {
    this._userTokenIds = new Array<any>();
    this._cache = cache;
  }


  public connectToWebSocket(httpServer: HttpServer): void {
    // initialize the WebSocket server instance
    this.wss = new WebSocket.Server({ server: httpServer });

    // if arrow function () =>{} not used then this pointer points to function itself not the parent class 
    this.wss.on("connection", (websocketClient, request) => {
      // console.log("A new WebSocket connection has been established");

      // request must be from client ws://<IP>:<Port>/path?token=<anuValue>
      let path = url.parse(request.url, true).query;
      this._cache.storeData(path.token, websocketClient);

      let connection: IWebSocketMessage = {
        data: ["ok"],
        event: "connection"
      };

      websocketClient.send(JSON.stringify(connection));
    });
  }

  public sendMessage(message: IWebSocketMessage): void {
    try {
    /*this.wss.clients.forEach(client => { 
      setInterval(
        () => client.send(JSON.stringify(message)),
        5000
      );
      client.send(JSON.stringify(message));
    });*/
    // console.log('server resp', message);

    let client = this._cache.getData(message.token) as WebSocket;
    console.log(message.event);
    if (client && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    } else if (client) {
      client.close();
      this._cache.deleteKey(message.token);
    }
  } catch(error) { 
    //console.log(error.stack);
  }
  }
}



