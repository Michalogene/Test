import React, { useState, useEffect } from 'react';
import { StyleSheet, Image, Platform } from 'react-native';
import * as Location from 'expo-location';
import { Text, View } from '@/components/Themed';
import locationService from '@/services/locationService';
import tripDetectionService from '@/services/tripDetectionService';
import transportModeService from '@/services/transportModeService';
import co2Service from '@/services/co2Service';
import earthHealthService from '@/services/earthHealthService';
import { Trip } from '@/types/trip';

export default function DashboardScreen() {
  const [earthHealth, setEarthHealth] = useState(earthHealthService.getEarthHealth());
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
      locationService.startLocationTracking();
    }

    locationService.setLocationUpdateCallback((locations: Location.LocationObject[]) => {
      const newTrips = tripDetectionService.processLocationUpdate(locations);
      if (newTrips.length > 0) {
        newTrips.forEach(trip => {
          trip.mode = transportModeService.detectTransportMode(trip);
          trip.co2Emissions = co2Service.calculateCO2Emissions(trip);
          earthHealthService.addCO2Emission(trip.co2Emissions);
        });
        setTrips(prevTrips => [...prevTrips, ...newTrips]);
        setEarthHealth(earthHealthService.getEarthHealth());
      }
    });

    return () => {
      locationService.setLocationUpdateCallback(() => {});
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Earth</Text>

      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/814/814513.png' }}
        style={styles.earthImage}
      />

      <Text style={styles.healthCounter}>Health: {earthHealth.toFixed(0)}%</Text>

      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      <Text style={styles.subtitle}>Recent Trips</Text>
      {trips.slice(-3).map(trip => (
        <Text key={trip.id} style={styles.tripInfo}>
          {trip.mode}: {trip.distance.toFixed(2)} km, {trip.co2Emissions?.toFixed(2)} kg CO₂
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1F2937',
  },
  earthImage: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },
  healthCounter: {
    fontSize: 18,
    color: '#4B5563',
    marginBottom: 30,
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  tripInfo: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  }
});
