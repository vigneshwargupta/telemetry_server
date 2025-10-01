import { injectable } from "inversify";
import { ServerResponseStatus } from "./server.response.status";

@injectable()
export abstract class ServerResponseBase { 

    public Status: ServerResponseStatus;
    public Message: string;

    protected constructor() { 
        this.Status = ServerResponseStatus.Ok;
    }

    public Report(status: ServerResponseStatus, message: string = "") {
        this.Status = status;

        this.Message = message;
    }
}

