export interface IWebSocketMessage {
    event: string;
    data: any[];
    error?: string;
    token?: string;
  }
