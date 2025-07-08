import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';

// Request user permission for notifications
export const requestUserPermission = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Notification permissions enabled.');
    getFCMToken(); // Fetch FCM Token
  } else {
    console.log('Notification permissions denied.');
  }
};

// Get FCM token for the device
const getFCMToken = async () => {
  try {
    const token = await messaging().getToken();
    if (token) {
      console.log('FCM Token:', token);
    } else {
      console.log('Failed to get FCM token.');
    }
  } catch (error) {
    console.error('Error fetching FCM token:', error);
  }
};

// Listen to notifications
export const notificationListener = () => {
  // Foreground notification listener
  messaging().onMessage(async (remoteMessage) => {
    console.log('Foreground notification:', remoteMessage);
    Alert.alert(
      remoteMessage.notification.title,
      remoteMessage.notification.body
    );  
  });

  // Notification opened in background
  messaging().onNotificationOpenedApp((remoteMessage) => {
    console.log('Notification caused app to open in background:', remoteMessage);
    // Navigate to specific screen if needed
  });

  // Notification opened when app is in quit state
  messaging()
    .getInitialNotification()
    .then((remoteMessage) => {
      if (remoteMessage) {
        console.log('Notification caused app to open from quit state:', remoteMessage);
        // Navigate to specific screen if needed
      }
    });
};
