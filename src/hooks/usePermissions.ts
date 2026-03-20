import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

interface PermissionState {
  camera: boolean;
  location: boolean;
  notification: boolean;
  allGranted: boolean;
  requesting: boolean;
}

export const usePermissions = () => {
  const [permissions, setPermissions] = useState<PermissionState>({
    camera: false,
    location: false,
    notification: true,
    allGranted: false,
    requesting: true,
  });

  useEffect(() => {
    requestAll();
  }, []);

  const requestAll = async () => {
    setPermissions(prev => ({ ...prev, requesting: true }));
    try {
      const [cameraResult, locationResult] = await Promise.all([
        ImagePicker.requestCameraPermissionsAsync(),
        Location.requestForegroundPermissionsAsync(),
      ]);

      const cameraGranted = cameraResult.status === 'granted';
      const locationGranted = locationResult.status === 'granted';

      if (!cameraGranted) {
        Alert.alert(
          'Camera Permission Required',
          'Please enable camera access to take travel photos.',
          [{ text: 'OK' }]
        );
      }

      if (!locationGranted) {
        Alert.alert(
          'Location Permission Required',
          'Please enable location access to auto-detect your address.',
          [{ text: 'OK' }]
        );
      }

      setPermissions({
        camera: cameraGranted,
        location: locationGranted,
        notification: true,
        allGranted: cameraGranted && locationGranted,
        requesting: false,
      });
    } catch (error) {
      console.warn('Permission error:', error);
      setPermissions(prev => ({ ...prev, requesting: false }));
    }
  };

  return { permissions, requestAll };
};