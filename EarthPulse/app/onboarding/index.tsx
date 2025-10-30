import React from 'react';
import { View, Text, Button, StyleSheet, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import locationService from '@/services/locationService';

export default function OnboardingScreen() {
  const router = useRouter();
  const [isLocalOnly, setIsLocalOnly] = React.useState(false);

  const handleConsent = async (consentLevel: 'always' | 'in-use' | 'denied') => {
    if (consentLevel === 'denied') {
      Alert.alert(
        "Permissions Required",
        "Location permissions are required to track your carbon footprint. You can enable them later in the settings."
      );
      // Still navigate to the app, but tracking will be disabled.
      router.replace('/(main)/(tabs)');
      return;
    }

    const permissionsGranted = await locationService.requestPermissions();
    if (permissionsGranted) {
      locationService.startLocationTracking();
      console.log(`Consent given: ${consentLevel}, Local only: ${isLocalOnly}`);
      router.replace('/(main)/(tabs)');
    } else {
      Alert.alert(
        "Permissions Denied",
        "You need to grant location permissions to use the core features of the app."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to EarthPulse</Text>
      <Text style={styles.description}>
        Our app needs your location to track your journeys and calculate your carbon footprint.
        Your data is safe with us.
      </Text>

      <View style={styles.consentButtons}>
        <Button title="Always Allow" onPress={() => handleConsent('always')} />
        <Button title="Allow While Using App" onPress={() => handleConsent('in-use')} />
        <Button title="Deny" onPress={() => handleConsent('denied')} />
      </View>

      <View style={styles.localOnlyContainer}>
        <Text style={styles.localOnlyText}>Local only mode</Text>
        <Switch
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={isLocalOnly ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={setIsLocalOnly}
          value={isLocalOnly}
        />
      </View>
      <Text style={styles.localOnlyDescription}>
        If you enable local only mode, all your data will be stored on your device and will not be sent to our servers.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  description: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#6B7280',
  },
  consentButtons: {
    width: '100%',
    marginBottom: 30,
  },
  localOnlyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  localOnlyText: {
    marginRight: 10,
    fontSize: 16,
  },
  localOnlyDescription: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 12,
  },
});
