import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

const LOCATION_TASK_NAME = 'background-location-task';

let onLocationUpdate: ((locations: Location.LocationObject[]) => void) | null = null;

// Define the background task
TaskManager.defineTask(LOCATION_TASK_NAME, ({ data, error }) => {
  if (error) {
    console.error(error);
    return;
  }
  if (data) {
    const { locations } = data as { locations: Location.LocationObject[] };
    if (onLocationUpdate) {
      onLocationUpdate(locations);
    }
  }
});

const requestPermissions = async () => {
  const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
  if (foregroundStatus === 'granted') {
    const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
    if (backgroundStatus === 'granted') {
      return true;
    }
  }
  return false;
};

const startLocationTracking = async () => {
  const hasPermissions = await requestPermissions();
  if (!hasPermissions) {
    console.log('Location permissions not granted');
    return;
  }

  await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
    accuracy: Location.Accuracy.Balanced,
    timeInterval: 5 * 60 * 1000, // 5 minutes
    distanceInterval: 100, // 100 meters
    deferredUpdatesInterval: 5 * 60 * 1000, // 5 minutes
    pausesUpdatesAutomatically: true,
  });
  console.log('Location tracking started');
};

const stopLocationTracking = async () => {
  await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
  console.log('Location tracking stopped');
};

const setLocationUpdateCallback = (callback: (locations: Location.LocationObject[]) => void) => {
  onLocationUpdate = callback;
};

export default {
  requestPermissions,
  startLocationTracking,
  stopLocationTracking,
  setLocationUpdateCallback,
};
