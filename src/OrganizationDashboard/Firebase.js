// firebase.js
import { firebase } from '@react-native-firebase/app';
import '@react-native-firebase/firestore';
import '@react-native-firebase/messaging';
import '@react-native-firebase/storage';

// Firebase configuration from your Firebase project settings
const firebaseConfig = {
  apiKey: "AIzaSyChwaoWh61oW4lYLAp6ErrUR0XiRDxu-r0",
 // authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "voleman-35fb1",
  storageBucket: "gs://voleman-35fb1.appspot.com",
  messagingSenderId: "755141002500",
  appId: "1:755141002500:android:ccf2436d457fdf0c333c51",
};

// Initialize Firebase if it hasn't been initialized yet
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export { firebase };
