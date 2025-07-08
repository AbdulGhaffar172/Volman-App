import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TextInput,
  Button,
  TouchableOpacity,
  ImageBackground,
  Alert
} from 'react-native';
import {Checkbox} from 'native-base';
import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PasswordInput from '../Component/input/passwordInput';
import color from '../Assets/colors/colors';
import normalize from 'react-native-normalize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Formik} from 'formik';
import * as yup from 'yup';
import {APIS} from '../Apiurls/Apis';
const SignupValidationSchema = yup.object().shape({
  password: yup
    .string()
    .min(8, ({min}) => `Password must be at least ${min} characters`)
    .required('Password is required')
    .matches(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/,
      'Password Must Contain atleast 8 Character one is Uppercase letter and one is lowercase letter one number',
    ),
  confirmpass: yup
    .string()
    .min(8)
    .oneOf([yup.ref('password')], 'Your Password do not matched')
    .required('Confirm Password is required'),
});
const Step4 = () => {
  const [data, setUserData] = useState('');
  const [isVisible, setisVisible] = useState(false);
  const [isVisibleconfirm, setisVisibleconirm] = useState(false);
  const navigation = useNavigation();
  navigation.setOptions({
    headerShown: true,
    headerTransparent: true,
  });
  const GetUserData = async () => {
    const value = await AsyncStorage.getItem('userData');
    console.log(value, 'value get');

    setUserData(JSON.parse(value));
  };



  useEffect(() => {
    GetUserData();
  }, []);
  console.log(data,'dataasync')


  const [password, setPassword] = useState('');
  // const [isVisible, setIsVisible] = useState(false);


  // formdata.append('first_name', data?.Firstname || '');
  // formdata.append('last_name', data?.LastName || '');
  // formdata.append('email', data?.Email || '');
  // formdata.append('password', password || '');
  // formdata.append('no_of_events',  data?.noannaualevent || ''); // Hardcoded value
  // formdata.append('user_type', data?.usertype || '');
  // formdata.append('title', data?.orgnaizationTitle || ''); // Hardcoded value
  // formdata.append('department_name',data?.departmentname || ''); // Hardcoded value
  // formdata.append('phone', data?.PhoneNumber || '');
  // formdata.append('gender', data?.gender || '');
  // formdata.append('date', data?.formatedate || '');
  // formdata.append('zip_code', data?.zipcode || '');
  // formdata.append('city', data?.City || '');
  // formdata.append('country_code', data?.CountryCodeValue || '');
  // formdata.append('country_id', data?.CountryId || '');
  // formdata.append('address', data?.Address || '');
  // formdata.append('state', data?.State || '');
  // formdata.append('description',data?.description || '' );




  const registerUser = async ( data, navigation) => {
    try {
      console.log(data,'dadadadadad')
      // Set up headers
      const myHeaders = new Headers();
      myHeaders.append("Accept", "application/json");
      myHeaders.append("Cookie", "PHPSESSID=67f36puq7nv3lm4hqa8a8872og");
  
      // Create FormData and append all fields
      const formdata = new FormData();
      formdata.append("user_type", data.usertype || "1");

      formdata.append("first_name", data.Firstname || "John");
      console.lod('data.Firstname',data.Firstname)
      formdata.append("last_name", data.LastName || "BRINGUS");
      console.lod('data.LastName',data.LastName)

      formdata.append("phone", data.PhoneNumber || "+1234567890");
      console.lod('data.PhoneNumber',data.PhoneNumber)

      formdata.append("country_id", data.CountryId || "101");
      console.lod('data.CountryId',data.CountryId)

      formdata.append("country_code", data.CountryCodeValue || "US");
      console.lod('data.CountryCodeValue',data.CountryCodeValue)

      formdata.append("address", data.Address || "123 Elm Street");
      console.lod('data.Address',data.Address)

      formdata.append("state", data.State || "California");
      console.lod('data.State',data.State)

      formdata.append("zip_code", data.zipcode || "90210");
      console.lod('data.zipcode',data.zipcode)

      formdata.append("city", data.City || "Los Angeles");
      console.lod('data.City',data.City)

      formdata.append("email", data.Email || "john.bringus29@example.com");
      console.lod('data.Email',data.Email)

      // formdata.append("number_of_events", data.number_of_events || "5");
      formdata.append("title", data.orgnaizationTitle || "Biryani organization");
      console.lod('data.orgnaizationTitle',data.orgnaizationTitle)

      formdata.append("password", password || "password123");
      console.lod('data.password',data.password)

      formdata.append("date", data.formatedate || "2024-11-06");
      console.lod('data.formatedate',data.formatedate)

      formdata.append("created_at","2024-11-06 10:00:00");
      // console.lod('data.Firstname',data.Firstname)

      formdata.append("gender", data.gender || "1");
      console.lod('data.gender',data.gender)
      
      formdata.append("department_name", data.departmentname || "BLOOD");
      console.lod('data.departmentname',data.departmentname)

      formdata.append("no_of_events", data.noannaualevent || "14");
      console.lod('data.Firstname',data.noannaualevent)

      formdata.append("description", data.description || "lorem pattram attrram battram");
      console.lod('data.description',data.description)

  
      // Append image file if provided
      
        formdata.append("image", {
          uri: data.uri || '', // URI from your image picker
          name: data.fileName || '', // File name
          type: data.type || '', // MIME type
        });
      
  
      // Request options
      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: formdata,
        redirect: "follow",
      };
  
      // Fetch API call
      const response = await fetch("https://fisdemoprojects.com/volmanNew/api/register.php", requestOptions);
      const result = await response.json();
  
      console.log(result,'registeapiresult');
      if (result?.status === 'success') {
        navigation.navigate('Step5');
      } else {
        console.error(JSON.stringify(result?.status));
        Alert.alert('Error', result?.error);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };
  
 
  


  const onSubmit = async (values, data, navigation) => {
    try {
      // Create headers
      const myHeaders = new Headers();
      myHeaders.append('Cookie', 'PHPSESSID=r401kr29ocfrvv38emv2f0pcf0');
  
      // Create FormData and append fields
      const formdata = new FormData();
      formdata.append('first_name', data?.Firstname || 'N/A');
formdata.append('last_name', data?.LastName || 'N/A');
formdata.append('email', data?.Email || '');
formdata.append('password', password || '');
formdata.append('number_of_events', data?.noannaualevent || '0'); // Default to '0' if no value
formdata.append('user_type', data?.usertype || 'user'); // Default to 'user' if no value
formdata.append('title', data?.orgnaizationTitle || 'Organization Title'); // Default to a placeholder
formdata.append('department_name', data?.departmentname || 'Department Name'); // Default to a placeholder
formdata.append('phone', data?.PhoneNumber || '000-000-0000'); // Default phone number
formdata.append('gender', data?.gender || 'not specified'); // Default gender
formdata.append('date', data?.formatedate || '1970-01-01'); // Default date
formdata.append('zip_code', data?.zipcode || '00000'); // Default ZIP code
formdata.append('city', data?.City || 'City Name'); // Default city name
formdata.append('country_code', data?.CountryCodeValue || '000'); // Default country code
formdata.append('country_id', data?.CountryId || '0'); // Default country ID
formdata.append('address', data?.Address || 'Street Address'); // Default address
formdata.append('state', data?.State || 'State Name'); // Default state name
formdata.append('description', data?.description || 'No description provided'); // Default description
formdata.append("created_at", " 2024-11-06 10:00:00");
 // Hardcoded value
      // formdata.append("country", data?.State || '');
  
      // Append the image
      formdata.append('image', {
        uri: data?.uri || '', // URI from your image picker
        name: data?.fileName || '', // File name
        type: data?.type || '', // MIME type
      });
  
      // Set up request options
      const requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };
  
      // Make the API request
      const response = await fetch(
        'https://fisdemoprojects.com/volmanNew/api/register.php',
        requestOptions
      );
  
      const result = await response.json();
  
      // Handle the response
      if (result?.status === 'success') {
        navigation.navigate('Step5');
      } else {
        console.error(JSON.stringify(result?.status));
        Alert.alert('Error', result?.error);
      }
    } catch (error) {
      console.error('Network Error:', error);
      Alert.alert('Network Error', 'Failed to submit the form. Please try again.');
    }
  };

console.log(password,'passwordregister')


  return (
    <Formik
      initialValues={{
        password: '',
        confirmpass: '',
      }}
      onSubmit={async (values) => {
        try {
          // Set up headers
          const myHeaders = new Headers();
          myHeaders.append("Accept", "application/json");
          myHeaders.append("Cookie", "PHPSESSID=67f36puq7nv3lm4hqa8a8872og");
      
          // Create FormData and append all fields
          const formdata = new FormData();
          formdata.append("user_type",  data?.usertype);
          console.log("data.usertype", data?.usertype);
      
          formdata.append("first_name", data?.Firstname || "John");
          console.log("data.Firstname", data?.Firstname);
      
          formdata.append("last_name", data?.LastName || "BRINGUS");
          console.log("data.LastName", data?.LastName);
      
          formdata.append("phone", data?.PhoneNumber || "+1234567890");
          console.log("data.PhoneNumber", data?.PhoneNumber);
      
          formdata.append("country_id", data?.CountryId || "101");
          console.log("data.CountryId", data?.CountryId);
      
          formdata.append("country_code", data?.CountryCodeValue || "US");
          console.log("data.CountryCodeValue", data?.CountryCodeValue);
      
          formdata.append("address", data?.Address || "123 Elm Street");
          console.log("data.Address", data?.Address);
      
          formdata.append("state", data?.State || "California");
          console.log("data.State", data?.State);
      
          formdata.append("zip_code", data?.zipcode || "90210");
          console.log("data.zipcode", data?.zipcode);
      
          formdata.append("city", data?.City || "Los Angeles");
          console.log("data.City", data?.City);
      
          formdata.append("email", data?.Email || "john.bringus29@example.com");
          console.log("data.Email", data?.Email);
      
          formdata.append("title", data?.orgnaizationTitle || "Biryani organization");
          console.log("data.orgnaizationTitle", data?.orgnaizationTitle);
      
          formdata.append("password", password || "password123");
          console.log("data.password", password);
      
          formdata.append("date", data?.formatedate || "2024-11-06");
          console.log("data.formatedate", data?.formatedate);
      
          formdata.append("created_at", "2024-11-06 10:00:00");
      
          formdata.append("gender", data?.gender || "1");
          console.log("data.gender", data?.gender);
      
          formdata.append("department_name", data?.departmentname || "BLOOD");
          console.log("data.departmentname", data?.departmentname);
      
          formdata.append("no_of_events", data?.noannaualevent || "14");
          console.log("data.noannaualevent", data?.noannaualevent);
      
          formdata.append("description", data?.description || "lorem pattram attrram battram");
          console.log("data.description", data?.description);
          formdata.append("qualification", data?.qualification);
          console.log("data.description", data?.qualification);

formdata.append("occupation", data?.occupation);
console.log("data.description", data?.occupation);

formdata.append("about_me", data?.aboutme);
console.log("data.description", data?.aboutme);

      
          // Append the image
          if (data.image && data.image.uri && data.image.fileName && data.image.type) {
            formdata.append('image', {
              uri: data.image.uri, // URI of the image
              name: data.image.fileName, // File name
              type: data.image.type, // MIME type
            });
          } else {
            console.log('No image found');
          }
          console.log('data.image',data.image)
      
          // Request options
          const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: formdata,
            redirect: "follow",
          };
      
          // Fetch API call
          const response = await fetch("https://fisdemoprojects.com/volmanNew/api/register.php", requestOptions);
      
          // Check if the response is ok (status in the range 200-299)
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
      
          // Get the raw text response and attempt to parse it
          const result = await response.json();
          console.log("Raw response text:", result);
      
          
          
      
         
      
          if (result?.status === "success") {
            navigation.navigate("Step5");
          } else {
            console.error("Error:front", result?.status);
            Alert.alert("Errorfront", result?.error);
          }
        } catch (error) {
          console.error("Error:back", error);
          Alert.alert("Errorbackend", error.message || "Something went wrong. Please try again.");
        }
      }}
      
      
      validationSchema={SignupValidationSchema}>
      {({
        values,
        errors,
        touched,
        handleChange,
        isValid,
        setFieldValue,
        setFieldTouched,
        handleSubmit,
      }) => (
        <View style={styles.container}>
          <ImageBackground
            source={require('./../Assets/Mask.png')}
            resizeMode="cover"
            style={styles.backgroundImg}>
            <ScrollView style={styles.contentStyle}>
              <Text style={styles.setPassword}>Set Password</Text>
              <View style={styles.inputContainer}>
                {/* <PasswordInput
                  placeholder="Password"
                  placeholderTextColor="#444444"
                  onBlur={() => setFieldTouched('password')}
                  onChangeText={handleChange('password')}
                  value={values.password}
                  secureTextEntry={isVisible ? false : true}
                  name={isVisible ? 'eye-off' : 'eye'}
                  onPress={() => {
                    setisVisible(!isVisible);
                  }}
                /> */}
                <PasswordInput
  placeholder="Password"
  placeholderTextColor="#444444"
  onBlur={() => setFieldTouched('password')}
  onChangeText={(text) => {
    handleChange('password')(text); // Update Formik's value
    setPassword(text); // Save to useState
  }}
  value={password} // Use the useState variable
  secureTextEntry={!isVisible} // Simplified boolean expression
  name={isVisible ? 'eye-off' : 'eye'}
  onPress={() => {
    setisVisible(!isVisible); // Toggle visibility
  }}
/>
              </View>
              {touched.password && errors.password && (
                <Text style={{color: 'red', fontSize: 12, marginLeft: 20}}>
                  {errors.password}
                </Text>
              )}
              <View style={styles.inputContainer}>
                <PasswordInput
                  placeholder="Confirm Password"
                  placeholderTextColor="#444444"
                  value={values.confirmpass}
                  onBlur={() => setFieldTouched('confirmpass')}
                  onChangeText={handleChange('confirmpass')}
                  secureTextEntry={isVisibleconfirm ? false : true}
                  name={isVisibleconfirm ? 'eye-off' : 'eye'}
                  onPress={() => {
                    setisVisibleconirm(!isVisibleconfirm);
                  }}
                />
              </View>
              {touched.confirmpass && errors.confirmpass && (
                <Text style={{color: 'red', fontSize: 12, marginLeft: 20}}>
                  {errors.confirmpass}
                </Text>
              )}
              <View style={styles.baseText}>
                <Checkbox
                  borderColor={color.default}
                  value="test"
                  accessibilityLabel="This is a dummy checkbox"
                />
                <View style={styles.acceptTerms}>
                 
                  <Text style={styles.agreeText}>
                    I agree to accept the  </Text>
                    <TouchableOpacity
                   onPress={() => {
                    navigation.navigate('termsandcondtion');
                  }}
                  >
                    <Text style={styles.innerText}>
                      {' '}
                      terms of use &
                    </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate('privacypolicy');
                      }}
                    >
                    <Text style={styles.innerText}>
                      {' '}
                       privacy policy
                    </Text>
                    </TouchableOpacity>
                  
                
               
                 
                </View>
              </View>

              <TouchableOpacity style={styles.loginBtn} onPress={handleSubmit}>
                <Text style={styles.btnText}>Submit</Text>
              </TouchableOpacity>
            </ScrollView>
          </ImageBackground>
        </View>
      )}
    </Formik>
  );
};

export default Step4;

const styles = StyleSheet.create({
  innerText: {
    color: color.btnColor,
    fontWeight: 'bold',
    lineHeight: 20,
    fontSize: 16,
  },
  agreeText: {
    color: color.default,
    paddingLeft: 5,
  },

  setPassword: {
    color: color.btnColor,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#272075',
    marginBottom: 30,
    marginTop: 50,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  backgroundImg: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  loginBtn: {
    marginTop: 27,
    width: '50%',
    borderRadius: 6,
    backgroundColor: color.btnColor,
    textAlign: 'center',
    height: normalize(55),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  btnText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
  contentStyle: {
    marginTop: 30,
    width: '90%',
  },
  acceptTerms: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '90%',
  },
  baseText: {
    fontSize: 16,
    flexDirection: 'row',
    marginTop: 15,
    color: color.default,
    width: '100%',
    flexWrap: 'wrap',
  },
  inputContainer: {
    marginBottom: 14,
  },
});
