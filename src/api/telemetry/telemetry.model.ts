import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../db';

export interface TelemetryAttributes {
  id?: number;
  eventType: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: number;
  value: number;
  latitude: number;
  longitude: number;
  userId?: string;
  tripId?: string;
}

export interface TelemetryCreationAttributes extends Optional<TelemetryAttributes, 'id'> {}

export class Telemetry extends Model<TelemetryAttributes, TelemetryCreationAttributes> implements TelemetryAttributes {
  public id!: number;
  public eventType!: string;
  public severity!: 'low' | 'medium' | 'high';
  public timestamp!: number;
  public value!: number;
  public latitude!: number;
  public longitude!: number;
  public userId?: string;
  public tripId?: string;
}

Telemetry.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    eventType: { type: DataTypes.STRING, allowNull: false },
    severity: { type: DataTypes.ENUM('low', 'medium', 'high'), allowNull: false },
    timestamp: { type: DataTypes.BIGINT, allowNull: false },
    value: { type: DataTypes.FLOAT, allowNull: false },
    latitude: { type: DataTypes.FLOAT, allowNull: false },
    longitude: { type: DataTypes.FLOAT, allowNull: false },
    userId: { type: DataTypes.STRING, allowNull: true },
    tripId: { type: DataTypes.STRING, allowNull: true },
  },
  {
    sequelize,
    modelName: 'Telemetry',
    tableName: 'telemetry_events',
    timestamps: false,
  }
);
