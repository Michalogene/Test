import React from 'react';
import { StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Trip } from '@/types/trip';

// Mock data for now
const mockTrips: Trip[] = [
  { id: '1', startTime: Date.now() - 3600000, endTime: Date.now() - 3000000, distance: 5.2, mode: 'car', points: [], co2Emissions: 0.94 },
  { id: '2', startTime: Date.now() - 86400000, endTime: Date.now() - 86000000, distance: 2.1, mode: 'walk', points: [], co2Emissions: 0 },
  { id: '3', startTime: Date.now() - 172800000, endTime: Date.now() - 172000000, distance: 8.5, mode: 'bike', points: [], co2Emissions: 0 },
];

export default function TripsScreen() {

  const handleEditMode = (tripId: string) => {
    Alert.alert(
      "Edit Transport Mode",
      `This will allow you to change the transport mode for trip ${tripId}. (Functionality not yet implemented)`
    );
  };

  const renderItem = ({ item }: { item: Trip }) => (
    <View style={styles.tripContainer}>
      <View style={styles.tripInfo}>
        <Text style={styles.tripMode}>{item.mode.charAt(0).toUpperCase() + item.mode.slice(1)}</Text>
        <Text style={styles.tripDetails}>{new Date(item.startTime).toLocaleString()}</Text>
        <Text style={styles.tripDetails}>
          {item.distance.toFixed(2)} km - {item.co2Emissions?.toFixed(2)} kg CO₂
        </Text>
      </View>
      <TouchableOpacity style={styles.editButton} onPress={() => handleEditMode(item.id)}>
        <Text style={styles.editButtonText}>Edit</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Trips</Text>
      <FlatList
        data={mockTrips}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1F2937',
  },
  list: {
    flex: 1,
  },
  tripContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginHorizontal: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  tripInfo: {
    flex: 1,
  },
  tripMode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  tripDetails: {
    fontSize: 14,
    color: '#6B7280',
  },
  editButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#4F46E5',
    borderRadius: 5,
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
