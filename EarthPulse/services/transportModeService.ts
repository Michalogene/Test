import { Trip, TransportMode } from '@/types/trip';

const WALKING_SPEED_THRESHOLD = 7; // km/h
const BIKING_SPEED_THRESHOLD = 25; // km/h

const detectTransportMode = (trip: Trip): TransportMode => {
  const durationInHours = (trip.endTime - trip.startTime) / (1000 * 60 * 60);

  if (durationInHours === 0) {
    return 'still';
  }

  const averageSpeed = trip.distance / durationInHours;

  if (averageSpeed < WALKING_SPEED_THRESHOLD) {
    return 'walk';
  } else if (averageSpeed < BIKING_SPEED_THRESHOLD) {
    return 'bike';
  } else {
    return 'car';
  }
};

export default {
  detectTransportMode,
};
