import { HistoryModelAction } from './../api/history/history.model.action';
import { Container } from "inversify";
import { TYPES } from "../types/types";
import { IWebSocketServer, IHaversineFormula, ICache } from "../interfaces";
import { WebSocketServer } from "../websocket.server";
import { HaversineFormula } from "../haversine/haversine-formula";
import { WebsocketCache, ViewersCache, SlotsCache , SlotsBookCache} from "../cache";
import { UserModelAction, JwtModelAction, BookingModelAction, MarkerModelAction,
         ParkingRuleModelAction, ParkingTypeModelAction, CongestionRoadModelAction,
         ParkingMethodModelAction, VehicleTypeModelAction  } from "../api";
import { IUserModelAction, IJwtModelAction, ICounterAction, IBookingModelAction, IMarkerModelAction,
        IParkingRuleModelAction, IParkingTypeModelAction,ICongestionRoadModelAction, 
        IParkingMethodModelAction, IVehicleTypeModelAction  } from "../actions";
import { CounterModelAction } from "../common/counter.model.action";
import { IHistoryModelAction } from "actions/ihistory.action";
 
const IOCContainer = new Container();
IOCContainer.bind<IWebSocketServer>(TYPES.IWebSocketServer).to(WebSocketServer).inSingletonScope();
IOCContainer.bind<IHaversineFormula>(TYPES.IHaversineFormula).to(HaversineFormula).inSingletonScope();
IOCContainer.bind<ICache>(TYPES.WebsocketCache).to(WebsocketCache).inSingletonScope();
IOCContainer.bind<ICache>(TYPES.ViewersCache).to(ViewersCache).inSingletonScope();
IOCContainer.bind<ICache>(TYPES.SlotsBookCache).to(SlotsBookCache).inSingletonScope();
IOCContainer.bind<ICache>(TYPES.SlotsCache).to(SlotsCache).inSingletonScope();
IOCContainer.bind<IUserModelAction>(TYPES.UserModelAction).to(UserModelAction).inSingletonScope();
IOCContainer.bind<IJwtModelAction>(TYPES.JwtModelAction).to(JwtModelAction).inSingletonScope();
IOCContainer.bind<ICounterAction>(TYPES.CounterAction).to(CounterModelAction).inSingletonScope();
IOCContainer.bind<IBookingModelAction>(TYPES.BookingModelAction).to(BookingModelAction).inSingletonScope();
IOCContainer.bind<IMarkerModelAction>(TYPES.MarkerModelAction).to(MarkerModelAction).inSingletonScope();
IOCContainer.bind<IParkingRuleModelAction>(TYPES.ParkingRuleModelAction).to(ParkingRuleModelAction).inSingletonScope();
IOCContainer.bind<IParkingTypeModelAction>(TYPES.ParkingTypeModelAction).to(ParkingTypeModelAction).inSingletonScope();
IOCContainer.bind<IVehicleTypeModelAction>(TYPES.VehicleTypeModelAction).to(VehicleTypeModelAction).inSingletonScope();
IOCContainer.bind<IParkingMethodModelAction>(TYPES.ParkingMethodModelAction).to(ParkingMethodModelAction).inSingletonScope();
IOCContainer.bind<ICongestionRoadModelAction>(TYPES.CongestionRoadModelAction).to(CongestionRoadModelAction).inSingletonScope();
IOCContainer.bind<IHistoryModelAction>(TYPES.IHistoryModelAction).to(HistoryModelAction).inSingletonScope();

export { IOCContainer };
