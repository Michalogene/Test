import { Point, Trip } from '@/types/trip';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

const PAUSE_THRESHOLD = 5 * 60 * 1000; // 5 minutes in milliseconds

let currentTrip: Partial<Trip> = {};
let lastLocation: Point | null = null;

const processLocationUpdate = (locations: Point[]): Trip[] => {
  const newTrips: Trip[] = [];

  locations.forEach(location => {
    if (!lastLocation || (location.timestamp - lastLocation.timestamp) > PAUSE_THRESHOLD) {
      // End the current trip if it exists and has enough points
      if (currentTrip.points && currentTrip.points.length > 1) {
        currentTrip.endTime = lastLocation!.timestamp;
        newTrips.push(currentTrip as Trip);
      }
      // Start a new trip
      currentTrip = {
        id: uuidv4(),
        startTime: location.timestamp,
        points: [location],
        distance: 0,
      };
    } else {
      // Add the point to the current trip
      currentTrip.points?.push(location);
      currentTrip.distance! += calculateDistance(lastLocation, location);
    }
    lastLocation = location;
  });

  return newTrips;
};

// Haversine formula to calculate distance between two points
const calculateDistance = (point1: Point, point2: Point) => {
  const R = 6371; // Radius of the Earth in km
  const dLat = (point2.coords.latitude - point1.coords.latitude) * Math.PI / 180;
  const dLon = (point2.coords.longitude - point1.coords.longitude) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(point1.coords.latitude * Math.PI / 180) * Math.cos(point2.coords.latitude * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default {
  processLocationUpdate,
};
