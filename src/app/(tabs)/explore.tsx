import { ExampleMap } from '@/src/components/MapComponent';
import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { LatLng } from 'react-native-leaflet';
import { Button, Paragraph, Title } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  const [location, setLocation] = useState<LatLng | null>(null);
  const [markers, setMarkers] = useState<Array<{
    id: string;
    position: LatLng;
    title?: string;
    description?: string;
  }>>([]);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Location Permission Required',
          'This app needs location access to show nearby volunteers. We\'ll use Bangalore as the default location.',
          [{ text: 'OK' }]
        );
        // Default to Bangalore, India if permission denied
        setLocation({
          lat: 12.9716,
          lng: 77.5946
        });
        return;
      }

      try {
        let currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        setLocation({
          lat: currentLocation.coords.latitude,
          lng: currentLocation.coords.longitude,
        });
      } catch (error) {
        console.error('Error getting location:', error);
        Alert.alert(
          'Location Error',
          'Unable to get your current location. Using Bangalore as default.',
          [{ text: 'OK' }]
        );
        // Fallback to Bangalore, India
        setLocation({
          lat: 12.9716,
          lng: 77.5946
        });
      }
    })();
  }, []);

  const handleLocationPress = (pressedLocation: LatLng) => {
    const newMarker = {
      id: `marker-${Date.now()}`,
      position: pressedLocation,
      title: 'Tapped Location',
      description: `Lat: ${pressedLocation.lat.toFixed(4)}, Lng: ${pressedLocation.lng.toFixed(4)}`
    };
    setMarkers(prev => [...prev, newMarker]);
  };

  const handleMarkerPress = (markerId: string) => {
    Alert.alert('Marker Pressed', `Marker ${markerId} was pressed`);
  };

  const clearMarkers = () => {
    setMarkers([]);
  };

  if (!location) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Title>Loading Map...</Title>
          <Paragraph>Getting your location...</Paragraph>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Title>Explore Map</Title>
        <Button mode="outlined" onPress={clearMarkers} disabled={markers.length === 0}>
          Clear Markers ({markers.length})
        </Button>
      </View>
      <ExampleMap
        initialLocation={location}
        markers={markers}
        onLocationPress={handleLocationPress}
        onMarkerPress={handleMarkerPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
});
