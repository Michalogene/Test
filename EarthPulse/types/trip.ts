import { LocationObject } from 'expo-location';

export interface Point extends LocationObject {
  // Inherits coords, timestamp, etc. from LocationObject
}

export type TransportMode = 'still' | 'walk' | 'bike' | 'car' | 'public_transport' | 'unknown';

export interface Trip {
  id: string;
  startTime: number;
  endTime: number;
  distance: number; // in kilometers
  mode: TransportMode;
  points: Point[];
  co2Emissions?: number; // in kg
}
