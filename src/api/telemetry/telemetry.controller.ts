import { JsonController, Post, Get, Body, QueryParam, BadRequestError } from 'routing-controllers';
import { TelemetryService } from './telemetry.service';
import { TelemetryAttributes } from './telemetry.model';

@JsonController('/telemetry')
export class TelemetryController {
  private telemetryService = new TelemetryService();

  @Post('/')
  async saveEvent(@Body() event: TelemetryAttributes) {
    if (!event.eventType || !event.timestamp || !event.latitude || !event.longitude || !event.value || !event.severity) {
      throw new BadRequestError('Missing required telemetry event fields');
    }
    return this.telemetryService.saveEvent(event);
  }

  @Get('/')
  async getAllEvents() {
    return this.telemetryService.getAllEvents();
  }

  @Get('/user')
  async getEventsByUser(@QueryParam('userId') userId: string) {
    if (!userId) throw new BadRequestError('userId required');
    return this.telemetryService.getEventsByUser(userId);
  }

  @Get('/trip')
  async getEventsByTrip(@QueryParam('tripId') tripId: string) {
    if (!tripId) throw new BadRequestError('tripId required');
    return this.telemetryService.getEventsByTrip(tripId);
  }
}
