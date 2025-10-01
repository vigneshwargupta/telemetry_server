import { Service, Container  } from "typedi";
import { Mongoose, connect } from "mongoose";
import { Logger, LoggerService } from "../logger/logger.service";
import { useContainer } from "routing-controllers";

@Service()
export class Database {

  private reconnectTry = 1;
  private db_type: any = "mongodb";
  private db_host = process.env.DB_HOST;
  private db_port: number = parseInt(process.env.DB_PORT);
  private db_user = process.env.MONGO_ROOT_USERNAME || "root";
  private db_password = process.env.MONGO_ROOT_PASSWORD || "root";
  private db_name = process.env.DB_NAME ;
  private db_prefix = process.env.DB_PREFIX;
  private reconnect_seconds = parseInt(process.env.DATABASE_RECONNECT_SECONDS);
  private reconnect_max_try = parseInt(process.env.DATABASE_MAX_TRY_RECONNECT);
  private _db: Mongoose;
  private syncOption = process.env.NODE_ENV === "production" ? false : true;

  constructor(@Logger(__filename) private logger: LoggerService) { }

  private timeout(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
  * Setup database
  */
  public async setupDatabase(): Promise<Mongoose> {
    if (this._db) {
      // avoid setting up database connection again
      return;
    }
    try {
     /* this._db = await connect(`mongodb://${this.db_host}:/${this.db_port}//${this.db_name}?authSource=admin`, {
            useMongoClient: true,
            authSource: "admin",
            user: this.db_user,
            pass: this.db_password,
      }); */

      // use container from TypeDI
      useContainer(Container);

      let uri = `mongodb://${this.db_host}:${this.db_port}/${this.db_name}`;
      this.logger.info(uri);
      this._db = await connect(uri, {
        useMongoClient: true
  });

      this.logger.info(`Connected to database (${this.db_name}) successfully`);
      return this._db;
    } catch (err) {
      await this.reloadDatabase(err);
    }
  }

  /**
   * Try to reconnect to database
   */
  private async reloadDatabase(err: Error) {
    if (this.reconnectTry > this.reconnect_max_try) {
      throw err;
    }
    // we should try to reconnect a few times
    this.logger.warn(`Can't connect to the ${this.db_type} (${this.db_name}) database! Reason => ${err.message}`);
    this.logger.warn(`Trying to reconnect in ${this.reconnect_seconds} seconds ` +
      `| ${this.reconnectTry}/${this.reconnect_max_try}`);
    this.reconnectTry = this.reconnectTry + 1;
    await this.timeout(this.reconnect_seconds * 1000);
    return this.setupDatabase();
  }

  /**
   * Stop database
   */
  public async stopDatabase(): Promise<void> {
    try {
      await this._db.connection.close();
    } catch (error) {
      throw error;
    }
  }
}
