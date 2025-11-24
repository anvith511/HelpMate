import * as Location from 'expo-location';
import { apiClient, ApiResponse } from './api';

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  altitudeAccuracy?: number;
  heading?: number;
  speed?: number;
  timestamp: number;
}

export interface AddressData {
  street?: string;
  city?: string;
  region?: string;
  postalCode?: string;
  country?: string;
  name?: string;
  isoCountryCode?: string;
}

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  address: AddressData;
}

export interface NearbyPlace {
  id: string;
  name: string;
  category: string;
  latitude: number;
  longitude: number;
  distance: number; // in meters
  address?: string;
}

class LocationService {
  private watchId: Location.LocationSubscription | null = null;
  private lastKnownLocation: LocationData | null = null;

  /**
   * Permission management
   */
  async requestLocationPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting location permission:', error);
      return false;
    }
  }

  async checkLocationPermission(): Promise<Location.PermissionStatus> {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      return status;
    } catch (error) {
      console.error('Error checking location permission:', error);
      return Location.PermissionStatus.UNDETERMINED;
    }
  }

  async requestBackgroundLocationPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestBackgroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting background location permission:', error);
      return false;
    }
  }

  /**
   * Location retrieval methods
   */
  async getCurrentLocation(options?: {
    accuracy?: Location.Accuracy;
    timeout?: number;
    maximumAge?: number;
  }): Promise<LocationData> {
    try {
      const hasPermission = await this.requestLocationPermission();
      if (!hasPermission) {
        throw new Error('Location permission denied');
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: options?.accuracy || Location.Accuracy.Balanced,
        timeInterval: options?.timeout || 10000,
        distanceInterval: 0,
      });

      const locationData: LocationData = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy || undefined,
        altitude: location.coords.altitude || undefined,
        altitudeAccuracy: location.coords.altitudeAccuracy || undefined,
        heading: location.coords.heading || undefined,
        speed: location.coords.speed || undefined,
        timestamp: location.timestamp,
      };

      this.lastKnownLocation = locationData;
      return locationData;
    } catch (error) {
      console.error('Error getting current location:', error);
      throw new Error('Unable to get current location');
    }
  }

  getLastKnownLocation(): LocationData | null {
    return this.lastKnownLocation;
  }

  /**
   * Location watching (real-time updates)
   */
  async startWatchingLocation(
    callback: (location: LocationData) => void,
    options?: {
      accuracy?: Location.Accuracy;
      timeInterval?: number;
      distanceInterval?: number;
    }
  ): Promise<boolean> {
    try {
      const hasPermission = await this.requestLocationPermission();
      if (!hasPermission) {
        throw new Error('Location permission denied');
      }

      if (this.watchId) {
        await this.stopWatchingLocation();
      }

      this.watchId = await Location.watchPositionAsync(
        {
          accuracy: options?.accuracy || Location.Accuracy.Balanced,
          timeInterval: options?.timeInterval || 5000,
          distanceInterval: options?.distanceInterval || 10,
        },
        (location) => {
          const locationData: LocationData = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            accuracy: location.coords.accuracy || undefined,
            altitude: location.coords.altitude || undefined,
            altitudeAccuracy: location.coords.altitudeAccuracy || undefined,
            heading: location.coords.heading || undefined,
            speed: location.coords.speed || undefined,
            timestamp: location.timestamp,
          };

          this.lastKnownLocation = locationData;
          callback(locationData);
        }
      );

      return true;
    } catch (error) {
      console.error('Error starting location watch:', error);
      return false;
    }
  }

  async stopWatchingLocation(): Promise<void> {
    if (this.watchId) {
      this.watchId.remove();
      this.watchId = null;
    }
  }

  /**
   * Geocoding and reverse geocoding
   */
  async geocodeAddress(address: string): Promise<GeocodeResult[]> {
    try {
      const results = await Location.geocodeAsync(address);
      
      return Promise.all(
        results.map(async (result) => {
          const addressData = await this.reverseGeocode(result.latitude, result.longitude);
          return {
            latitude: result.latitude,
            longitude: result.longitude,
            address: addressData,
          };
        })
      );
    } catch (error) {
      console.error('Error geocoding address:', error);
      throw new Error('Unable to geocode address');
    }
  }

  async reverseGeocode(latitude: number, longitude: number): Promise<AddressData> {
    try {
      const results = await Location.reverseGeocodeAsync({ latitude, longitude });
      
      if (results.length === 0) {
        return {};
      }

      const result = results[0];
      return {
        street: result.street || undefined,
        city: result.city || undefined,
        region: result.region || undefined,
        postalCode: result.postalCode || undefined,
        country: result.country || undefined,
        name: result.name || undefined,
        isoCountryCode: result.isoCountryCode || undefined,
      };
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      throw new Error('Unable to reverse geocode coordinates');
    }
  }

  /**
   * Distance and area calculations
   */
  calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
    unit: 'km' | 'miles' = 'km'
  ): number {
    const R = unit === 'km' ? 6371 : 3959; // Earth's radius in km or miles
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
      Math.cos(this.toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  isWithinRadius(
    centerLat: number,
    centerLon: number,
    pointLat: number,
    pointLon: number,
    radiusKm: number
  ): boolean {
    const distance = this.calculateDistance(centerLat, centerLon, pointLat, pointLon);
    return distance <= radiusKm;
  }

  /**
   * Location-based API calls
   */
  async updateUserLocation(latitude: number, longitude: number): Promise<ApiResponse<void>> {
    return apiClient.post<void>('/users/me/location', {
      latitude,
      longitude,
      timestamp: Date.now(),
    });
  }

  async getNearbyUsers(
    latitude: number,
    longitude: number,
    radius: number = 10, // km
    userType?: 'volunteer' | 'user'
  ): Promise<ApiResponse<Array<{
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    distance: number;
    type: 'volunteer' | 'user';
  }>>> {
    return apiClient.get<any[]>('/users/nearby', {
      lat: latitude,
      lng: longitude,
      radius,
      type: userType,
    });
  }

  async searchNearbyPlaces(
    latitude: number,
    longitude: number,
    category?: string,
    radius: number = 5000 // meters
  ): Promise<ApiResponse<NearbyPlace[]>> {
    return apiClient.get<NearbyPlace[]>('/locations/nearby-places', {
      lat: latitude,
      lng: longitude,
      category,
      radius,
    });
  }

  /**
   * Location validation and safety
   */
  isValidCoordinate(latitude: number, longitude: number): boolean {
    return (
      latitude >= -90 &&
      latitude <= 90 &&
      longitude >= -180 &&
      longitude <= 180
    );
  }

  isLocationAccurate(accuracy: number, threshold: number = 100): boolean {
    return accuracy <= threshold; // accuracy in meters
  }

  isLocationRecent(timestamp: number, maxAgeMs: number = 300000): boolean {
    return Date.now() - timestamp <= maxAgeMs; // 5 minutes default
  }

  /**
   * Location sharing and privacy
   */
  async shareLocationWithUser(
    userId: string,
    duration: number = 3600000 // 1 hour in ms
  ): Promise<ApiResponse<void>> {
    const location = await this.getCurrentLocation();
    
    return apiClient.post<void>(`/users/${userId}/share-location`, {
      latitude: location.latitude,
      longitude: location.longitude,
      duration,
      timestamp: location.timestamp,
    });
  }

  async stopSharingLocation(userId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/users/${userId}/share-location`);
  }

  /**
   * Emergency location services
   */
  async sendEmergencyLocation(emergencyType: 'medical' | 'safety' | 'urgent'): Promise<ApiResponse<void>> {
    const location = await this.getCurrentLocation({ accuracy: Location.Accuracy.High });
    const address = await this.reverseGeocode(location.latitude, location.longitude);
    
    return apiClient.post<void>('/emergency/location', {
      type: emergencyType,
      latitude: location.latitude,
      longitude: location.longitude,
      accuracy: location.accuracy,
      address,
      timestamp: location.timestamp,
    });
  }
}

export const locationService = new LocationService();