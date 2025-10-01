import { Telemetry, TelemetryAttributes } from './telemetry.model';

export class TelemetryService {
  async saveEvent(event: TelemetryAttributes) {
    return Telemetry.create(event);
  }

  async getEventsByUser(userId: string) {
    return Telemetry.findAll({ where: { userId } });
  }

  async getEventsByTrip(tripId: string) {
    return Telemetry.findAll({ where: { tripId } });
  }

  async getAllEvents() {
    return Telemetry.findAll();
  }
}
