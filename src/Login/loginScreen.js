import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Modal,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import C_TextInput from '../Component/input/input';
import PasswordInput from '../Component/input/passwordInput';
import normalize from 'react-native-normalize';
import color from '../Assets/colors/colors';
import {APIS} from '../Apiurls/Apis';
import {useDispatch} from 'react-redux';
import {setUserimage} from '../Redux/Actions/actions';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import OrgorVolDropDown from '../Component/input/OrgorVolDropdown';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  LoginManager,
  GraphRequest,
  GraphRequestManager,
} from 'react-native-fbsdk-next'; // Import LoginManager

const {height, width} = Dimensions.get('screen');

const LoginScreen = () => {
  const navigation = useNavigation();
  const [password, setPassword] = useState(null);
  const [email, setEmail] = useState(null);
  const [isVisible, setisVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState();
  const [user_type, setUserType] = useState();
  const [isModalVisible, setModalVisible] = useState(false);
  const dispatch = useDispatch();
  const [googleUserType, setGoogleUserType] = useState(null);
  const [loginMethod, setLoginMethod] = useState(null); // Track which login method to use

  const handleDropdownSelect = async selectedValue => {
    setSelectedOption(selectedValue);
    const userTypeValue = selectedValue === 'Organization' ? 1 : 0;
    setUserType(userTypeValue);
    setModalVisible(false);

    if (loginMethod === 'Google' && isModalVisible) {
      await handleGoogleSignIn();
    } else if (loginMethod === 'Facebook' && isModalVisible) {
      await onFbLogin();
    }
  };

  const handleGoogleButtonClick = () => {
    setLoginMethod('Google');
    setModalVisible(true); // Open the modal for Google login
  };

  const handleFacebookButtonClick = () => {
    setLoginMethod('Facebook');
    setModalVisible(true);
  };
  const fbLogin = resCallback => {
    LoginManager.logOut();
    return LoginManager.logInWithPermissions(['email', 'public_profile']).then(
      result => {
        console.log('fb result==', result);
        if (
          result.declinedPermissions &&
          result.declinedPermissions.includes('email')
        ) {
          resCallback({message: 'Email is required'});
        }
        if (result.isCancelled) {
          console.log('error');
        } else {
          const infoRequest = new GraphRequest(
            '/me?fields=email,name,picture',
            null,
            resCallback,
          );
          new GraphRequestManager().addRequest(infoRequest).start();
        }
      },
      function (error) {
        console.log('Login failed with error:' + error);
      },
    );
  };

  const onFbLogin = async () => {
    try {
      await fbLogin(_responsInfoCallback);
    } catch (error) {
      console.log('error raised', error);
    }
  };

  const _responsInfoCallback = async (error, result) => {
    if (error) {
      console.log('error top', error);
      return;
    } else {
      const userData = result;
      console.log('fb data+++', userData);
    }
  };
  useEffect(() => {
    GoogleSignin.configure();
    setSelectedOption(null);
    setUserType(null);
    setEmail(null);
    setPassword(null);
  }, []);

  const Login = () => {
    var myHeaders = new Headers();
    var formdata = new FormData();
    formdata.append('email', email);
    formdata.append('password', password);
    formdata.append('user_type', user_type);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };

    fetch(APIS.login, requestOptions)
      .then(response => response.json())
      .then(async result => {
        console.log('Login Result:', result);

        if (result?.success === 'Successfully logged in.') {
          // Only update global state on successful login
          global.userid = result.id;
          global.Firstname = result.first_name;
          global.phone = result.phone;
          global.building_number = result.building_number;
          global.email = result.email;
          dispatch(setUserimage(result.image));
          global.street_name = result.street_name;
          global.city = result.city;
          global.LastName = result.last_name;
          global.district_name = result.district_name;
          global.usertype = result.user_type;
          global.org_id = result.organization_id;
          global.orgaddress = result.orgDetailcity;
          global.orgdepartment_name = result.orgDetailDepartName;
          global.orgdescription = result.orgDetailDescription;
          global.orgemail = result.orgDetailEmail;
          global.orgimage = result.orgDetailImage;
          global.orgphone = result.orgDetailPhone;
          global.orgshort_description = result.orgDetailShortDepart;
          global.orgtitle = result.orgDetailTitle;
          global.orglongitude = result.orgDetaillongitude;
          global.orglatitude = result.orgDetaillatitude;
          global.zip_code = result.zip_code;

          // Navigate only after global state is updated
          const userTypeValue = selectedOption === 'Organization' ? 1 : 0;
          const apiUserType = parseInt(result.user_type, 10);

          if (apiUserType === 0 && userTypeValue === 0) {
            navigation.navigate('parentscreen');
          } else if (apiUserType === 1 && userTypeValue === 1) {
            if (!result.orgDetailAddress || !result.orgDetailEmail) {
              navigation.navigate('parentscreen');
            } else {
              navigation.navigate('parentscreen');
            }
          } else {
            console.log('User type mismatch');
            alert('User type mismatch');
          }
        } else {
          // Handle login error
          console.log('Login Error:', result?.error);
          alert(result?.error);
        }
      })
      .catch(error => {
        console.error('Fetch Error:', error);
        alert('An unexpected error occurred.');
      });
  };

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userinfo = await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();
      console.log('Google User Info:', userinfo);
      console.log('Google Access Token:', tokens.accessToken);

      const googleUserName = userinfo?.user?.name;
      const googleUserEmail = userinfo?.user?.email;
      const googleUserPhoto = userinfo?.user?.photo;

      console.log('Google User Name:', googleUserName);
      console.log('Google User Email:', googleUserEmail);
      console.log('Google User Photo:', googleUserPhoto); // Set global.Firstname to the Google user's name

      if (googleUserName && googleUserEmail && googleUserPhoto) {
        global.Firstname = googleUserName;
        global.email = googleUserEmail;
        dispatch(setUserimage(googleUserPhoto));
        console.log('Global Firstname set to:', global.Firstname);
      }

      const googleUserTypeValue = googleUserType === 'Organization' ? 1 : 0; // Implement backend logic here to verify token, save user details, // and log in with googleUserTypeValue. // After successful login, navigate to the appropriate screen
      navigation.navigate('parentscreen');
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert('Cancel');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Signin in progress');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('PLAY_SERVICES_NOT_AVAILABLE');
      } else {
        Alert.alert('Something went wrong');
        console.error('Google Sign-In Error:', error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('./../Assets/Mask.png')}
        resizeMode="cover"
        style={styles.backgroundImg}>
        <ScrollView style={styles.contentStyle}>
          <View style={styles.logoStyle}>
            <Image
              style={styles.logoImg}
              source={require('./../Assets/Final.png')}
            />
          </View>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 20,
              marginBottom: 15,
            }}>
            <Text style={{color: color.purple, fontSize: 18}}>
              Select the option to login as a
            </Text>
            <Text style={{color: color.purple, fontSize: 18}}>
              Organization or Volunteer
            </Text>
          </View>
          <OrgorVolDropDown
            defaultButtonText={selectedOption}
            onSelect={handleDropdownSelect}
          />

          <View style={styles.inputContainer}>
            <C_TextInput
              icon={'email'}
              placeholder="Email"
              placeholderTextColor="#444444"
              onChangeText={e => setEmail(e)}
              style={{paddingHorizontal: 12}}
            />
          </View>

          <View style={styles.inputContainer}>
            <PasswordInput
              placeholder="Password"
              nameicon={'vpn-key'}
              placeholderTextColor="#444444"
              secureTextEntry={isVisible ? false : true}
              onChangeText={p => setPassword(p)}
              name={isVisible ? 'eye-off' : 'eye'}
              onPress={() => {
                setisVisible(!isVisible);
              }}
            />
          </View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('ForgotPassword');
            }}>
            <Text style={styles.forgotStyle}>Forgot Password?</Text>
          </TouchableOpacity>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.loginBtn}
              onPress={() => {
                Login();
              }}>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.orLoginCont}>
            <Text style={styles.orLoginStyle}>----or login with----</Text>
          </View>
          <View style={styles.iconContainer}>
            <TouchableOpacity
              onPress={() => {
                // setModalVisible(true);
                handleGoogleButtonClick();
              }}>
              <Image
                style={styles.googleImg}
                source={require('./../Assets/google.png')}
              />
            </TouchableOpacity>
            <Modal
              animationType="slide"
              transparent={true}
              visible={isModalVisible}
              onRequestClose={() => {
                setModalVisible(!isModalVisible);
              }}>
              <View style={styles.centeredView}>
                <View style={styles.modalView}>
                  <Text style={styles.modalText}>Login as:</Text>
                  <View style={{marginBottom: 50}}>
                    <OrgorVolDropDown
                      defaultButtonText={googleUserType}
                      onSelect={handleDropdownSelect}
                    />
                  </View>
                  <TouchableOpacity
                    style={styles.modalButton}
                    onPress={() => setModalVisible(false)}>
                    <Text style={styles.modalButtonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
            <TouchableOpacity
              onPress={() => {
                //googleSignIn();
                // onFbLogin();
                handleFacebookButtonClick();
              }}>
              <Icon name="facebook" size={50} color="#05096e" />
            </TouchableOpacity>
          </View>
          <View style={styles.accStyle}>
            <Text style={styles.haveAcc}>Don't have an account?</Text>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Option');
              }}>
              <Text style={styles.registerNow}> Register now</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

export default LoginScreen;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  backgroundImg: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  logoStyle: {
    justifyContent: 'center',
    width: '100%',
    alignItems: 'center',
    marginVertical: 40,
  },
  logoImg: {
    width: '35%',
    height: normalize(180),
  },
  inputContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 5,
  },
  forgotStyle: {
    width: '100%',
    textAlign: 'right',
    color: color.default,
    fontSize: 14,
    marginTop: 7,
  },
  contentStyle: {
    width: '90%',
  },
  loginBtn: {
    paddingHorizontal: 20,
    backgroundColor: color.purple,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    width: '50%',
  },
  loginText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: color.white,
  },
  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  orLoginCont: {
    marginVertical: 20,
  },
  orLoginStyle: {
    width: '100%',
    textAlign: 'center',
    color: '#646464',
    fontSize: 18,
  },
  accStyle: {
    fontSize: 20,
    color: color.default,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 10,
  },
  registerNow: {
    fontSize: 15,
    color: color.purple,
    textDecorationColor: color.purple,
    textDecorationStyle: 'solid',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
  },
  iconContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 5,
  },
  haveAcc: {
    color: color.default,
    fontSize: 15,
  },
  googleImg: {
    height: normalize(43),
    width: normalize(43),
    marginRight: 15,
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 35,
    paddingBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalButton: {
    backgroundColor: color.purple,
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    marginTop: 10,
    width: 200,
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
