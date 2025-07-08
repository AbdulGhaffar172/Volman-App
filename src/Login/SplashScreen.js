import { StyleSheet, Text, View,ImageBackground,Image } from 'react-native';
import React, {useEffect,useState} from 'react';
import color from '../Assets/colors/colors';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SplashScreen = ({navigation}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  useEffect(() => {
    const checkLoginStatus = async () => {
     
      try {
        // Retrieve login token
        const userToken = await AsyncStorage.getItem('userToken');
        const userType = await AsyncStorage.getItem('userType');

        if (userToken) {
          // User is logged in
          console.log('User is logged in:', userType);
          navigation.navigate('parentscreen'); // Replace with your home screen
        } else {
          // User is not logged in
          console.log('No userToken found, navigating to LoginScreen');
          navigation.navigate('LoginScreen'); // Replace with your login screen
        }
      } catch (error) {
        console.error('Error checking login status:', error);
        navigation.navigate('LoginScreen');
      }
    };

    // checkLoginStatus();
  }, [navigation]);



  useEffect(() => {
    setTimeout(() => {
      navigation.replace('LoginScreen');
    }, 3000);
  }, []);
  return (
    <View style={styles.container}>
      <ImageBackground source={require('./../Assets/Mask.png')} resizeMode="cover" style={styles.backgroundImg}>
        <Image
          source={require("./../Assets/Final.png")}
          style={{width: '60%', resizeMode: 'contain', }}
        />
        <View
        style={{alignItems:'center'}}
        >
          <Text
          style={{color:color.purple,fontSize:20,marginTop:-25}}
          >
            "A Partner is Facilitating Services"
          </Text>
        </View>

      </ImageBackground>
    </View>

    
  )
}

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',

  },
  // fadingContainer: {
  //   paddingVertical: 5,
  //   paddingHorizontal: 25,
  //   backgroundColor: 'lightseagreen',
  // },
  backgroundImg: {
    justifyContent: "center",
    alignItems: 'center',
    width: '100%',
    height: '100%'
  },
});

