import React ,{useEffect}from 'react';
import {View, Text} from 'react-native';
import MainNavigationHub from './src/Navigation/MainNavigationHub';
import SafeAreaView from 'react-native-safe-area-view';
import {Provider as PaperProvider} from 'react-native-paper';
import {Provider} from 'react-redux';
import {Store} from './src/Redux/Store/store';

import Step5 from './src/CreateAccount/Step5';
import { AuthProvider } from './src/AuthContext/AuthContext';
//import { firebase } from './src/OrganizationDashboard/Firebase';
import messaging from '@react-native-firebase/messaging';
// import { requestUserPermission, notificationListener } from './NotificationService';
import { requestUserPermission,notificationListener } from './src/Config/NotificationService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { tokens } from 'react-native-paper/lib/typescript/styles/themes/v3/tokens';



global.imagePath =
  'https://fisdemoprojects.com/volmanNew/public//Backend/images/';
function App() {
  useEffect(() => {
    // Request permissions and set up listeners
    requestUserPermission();
    notificationListener();

    AsyncStorage.removeItem("fcmtoken")
  }, []);
  // const requestUserPermission = async () => {
  //   const authStatus = await messaging().requestPermission();
  //   const enabled =
  //     authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //     authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  
  //   if (enabled) {
  //     console.log('Notification permissions enabled.');
    
  //   } else {
  //     console.log('Notification permissions denied.');
  //   }
  // };

  
  //   const fetchDeviceToken = async () => {
  //     try {
  //       // Ensure the app is registered to receive remote messages
  //       await messaging().registerDeviceForRemoteMessages();

  //       // Get the device token
  //       const token = await messaging().getToken();
  //       console.log('Device Token:', token);

  //       // Optionally, you can save the token to your backend for push notifications
  //     } catch (error) {
  //       console.error('Error fetching device token:', error);
  //     }
  //   };

  //   useEffect(() => {
  //     requestUserPermission();

  //     fetchDeviceToken();
  //   }, []);
     // Empty dependency array ensures this runs only once on component mount

  return (
    <Provider store={Store}>
      <PaperProvider>
        <AuthProvider>
        <MainNavigationHub />

        </AuthProvider>
      </PaperProvider>
    </Provider>
  );
}
export default App;
