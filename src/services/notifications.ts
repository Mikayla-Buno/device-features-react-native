import { Alert } from 'react-native';

export const requestNotificationPermission = async (): Promise<boolean> => {
  // No native permission needed for Alert-based notifications
  return true;
};

export const sendEntrySavedNotification = async (address: string): Promise<void> => {
  try {
    Alert.alert(
      '✈️ Travel Entry Saved!',
      `Your memory at "${address}" has been saved to your diary 🌸`,
      [{ text: 'Wonderful! 🌸', style: 'default' }],
      { cancelable: true }
    );
  } catch (error) {
    console.warn('Notification error:', error);
  }
};