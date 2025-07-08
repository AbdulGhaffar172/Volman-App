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
  Picker,
  PermissionsAndroid,
  ToastAndroid
} from 'react-native';

// import {Checkbox} from 'native-base';
import React, {useState, useRef,useEffect} from 'react';
import icons from '../Assets/app_icon/icons';
import Step5 from './Step5';
import NoCode from '../Component/NoCode';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import InputFieldcode from '../Component/InputFieldcode';
import CountryCode from '../Component/CountryCode';
import C_TextInput from '../Component/input/input';
import NameInput from '../Component/input/NameInput';
import normalize from 'react-native-normalize';
import color from '../Assets/colors/colors';
import SelectMonthDropdown from '../Component/input/BirthMonthDropDown';
import SelectYearDropdown from '../Component/input/BirthYearDropDown';
import SelectDateDropdown from '../Component/input/BirhtDateDropDown';

import CheckBox1 from '@react-native-community/checkbox';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Formik} from 'formik';
import * as yup from 'yup';
// import * as Yup from 'yup';
import {set, zip} from 'lodash';
import sendSMS from 'react-native-sms';

import PhoneInput, {getCountryCallingCode} from 'react-native-phone-input';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import Geolocation from 'react-native-geolocation-service';
import { launchImageLibrary } from 'react-native-image-picker';
import {useSelector, useDispatch} from 'react-redux';
import {setEmail} from '../Redux/Actions/actions';
const requestLocationPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Geolocation Permission',
        message: 'Can we access your location?',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    //console.log('granted', granted);
    if (granted === 'granted') {
      //console.log('You can use Geolocation');
      return true;
    } else {
      console.log('You cannot use Geolocation');
      return false;
    }
  } catch (err) {
    return false;
  }
};
const SignupValidationSchema = yup.object().shape({
  Firstname: yup
    .string()
    .min(3, 'Too Short')
    .max(500, 'Too Long')
    .required('Please Enter Your First Name'),
  Email: yup
    .string()
    .required('Please Enter Your  Email')
    .matches(/[a-z0-9]+@[a-z]+\.[a-z]{2,3}/, 'Please enter valid email'),
  PhoneNumber: yup
    .string()
    .required('Phone Number is Required')
    .matches(/^\d+$/, 'Phone Number'),

  // streetname: yup
  //   .string()
  //   .min(3, 'Too Short')
  //   .max(500, 'Too Long')
  //   .required('Please Enter Street Name'),
  // buildingnumber: yup.string().required('Required'),
  // districtname: yup
  //   .string()
  //   .min(3, 'Too Short')
  //   .max(500, 'Too Long')
  //   .required('Please Enter District Name'),
  zipcode: yup.string().required('Required1'),
  // eventscount: yup.string().required('Required2'),
  // orgnaizationTitle: yup.string().required('Required3'),
  City: yup
    .string()
    .min(3, 'Too Short')
    .max(500, 'Too Long')
    .required('Please Enter City'),
  //long: yup.string().min(1).required('Location is required'),
});


const Step1 = ({navigation, route}) => {
  const {otptype, email} = useSelector(state => state.OrganizationReducer);
  // const navigation = useNavigation();
  // navigation.setOptions({
  //   headerShown: true,
  //   headerTransparent: true,
  // });
  const {usertype} = route.params;

  console.log(usertype,'usertypeparam');
  const dispatch = useDispatch();
  const [maleChecked, setMaleChecked] = useState(false);
  const [femaleChecked, setFemaleChecked] = useState(false);
  const [code, setCode] = useState(1234);
  const [phoneNumber, setPhoneNumber] = React.useState('');
  const phoneInput = useRef(null);
  const [CountryCodeValue, setCountryCode] = useState('us');
  const [CountryId, setCountryId] = useState('1');
  const [image, setImage] = useState('');
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
const [Email, setemail] = useState('');
// const [phoneNumber, setPhoneNumber] = useState('');
const [address, setAddress] = useState('');
const [city, setCity] = useState('');
const [zipcode, setZipcode] = useState('');
const [state, setState] = useState('');
const [organizationTitle, setOrganizationTitle] = useState('');
const [departmentName, setDepartmentName] = useState('');
const [noAnnualEvents, setNoAnnualEvents] = useState('');
const [description, setDescription] = useState('');
const [gender, setGender] = useState(''); 
const[formatedate,setformatedate]=useState('');
const [qualification, setqualification] = useState('');
const [occupation, setoccupation] = useState('');
const [aboutme, setabutme] = useState('');





console.log(formatedate,'setformatedate');
console.log(gender,'gender');

const [birthDate, setDate] = useState('');
  const [birthMonth, setMonth] = useState('');
  const [birthYear, setYear] = useState('');
  // Math.floor(1000 + Math.random() * 9000)
  const handleMaleCheck = () => {
    setMaleChecked(true);
    setFemaleChecked(false);
  };

  const handleFemaleCheck = () => {
    setMaleChecked(false);
    setFemaleChecked(true);
  };

  const showToast = (message) => {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  };

  const onGallery = async () => {
    const options = {
      title: 'Select Image',
      type: 'library',
      options: {
        maxHeight: 200,
        maxWidth: 200,
        selectionLimit: 1,
        mediaType: 'photo',
        includeBase64: false,
      },
    };
    const result = await launchImageLibrary(options);
    //console.log(result);

    if (result.didCancel) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('You cancel the Gallery', ToastAndroid.SHORT);
      } else {
        alert('You cancel the Gallery');
      }
    } else if (result.error) {
      console.log('ImagePicker Error: ', response.error);
    } else if (result.customButton) {
      // console.log('User tapped custom button: ', response.customButton);
    } else {
      // console.log(result.assets[0],'im');
      setImage(result.assets[0]);
    }
  };

  const getMonthNumber = (monthName) => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
  
    return months.indexOf(monthName) + 1; // Returns the 1-based index of the month
  };

  useEffect(() => {
    if (birthDate && birthMonth && birthYear) {
      // Combine them into the format YYYY-MM-DD
      const formatted = `${birthYear}-${String(getMonthNumber(birthMonth)).padStart(2, '0')}-${String(birthDate).padStart(2, '0')}`;
      setformatedate(formatted); // Save the formatted date in useState
      console.log(formatted); // Log the formatted date
    }
  }, [birthDate, birthMonth, birthYear]); 
  console.log(formatedate,'formatedate');
  console.log(birthDate,'formatedate');

  console.log(birthMonth,'formatedate');

  console.log(birthYear,'formatedate');
  console.log(image.uri,'imageuriiiii');



  // const storeData = async (
  //   firstname,
  //   lastname,
  //   email,
  //   phno,
  //   City,
  //   state,
  //   Address,
   
  //   streetname,
  //   eventscount,
  //   orgTitle,
  
  //   CountryCode,
  //   CountryId,
 
  //   zipcode,
   
  //   PhoneNumber,
  //   Description,
  //   departmentname,
  //   imageUri,


  // ) => {
  //   try {
  //     let Data = {
  //       firstname,
  //       lastname,
  //       email,
  //       phno,
  //       City,
  //       streetname,
  //       state,
  //       eventscount,
  //       orgTitle,
  //       CountryCode,
  //       CountryId,
  //       Address,
  //       zipcode,
  //       PhoneNumber,
  //       Description,
  //       departmentname,
  //       imageUri 
  //     };
    
  //   await AsyncStorage.setItem('@user_Key', JSON.stringify(Data));
  //   console.log(Data, 'Value Saved');

    
  //   const savedData = await AsyncStorage.getItem('@user_Key');
  //   console.log(JSON.parse(savedData), 'Retrieved Value');
  // } catch (e) {
  //   console.log(e);
  // }
  // };

  const storeData = async (
    firstname,
    lastname,
    email,
    phno,
    City,
    state,
    Address,
    streetname,
    eventscount,
    orgTitle,
    CountryCode,
    CountryId,
    zipcode,
    PhoneNumber,
    Description,
    departmentname,
    imageUri,
    formattedDate // Ensure this is included if needed
  ) => {
    try {
      const Data = {
        firstname,
        lastname,
        email,
        phno,
        City,
        streetname,
        state,
        eventscount,
        orgTitle,
        CountryCode,
        CountryId,
        Address,
        zipcode,
        PhoneNumber,
        Description,
        departmentname,
        imageUri,
        formattedDate, // Include this if necessary
      };
      
      // Save the data in AsyncStorage
      await AsyncStorage.setItem('@user_Key', JSON.stringify(Data));
      console.log('Value Saved:', Data);
  
      // Retrieve and log the data to verify
      const savedData = await AsyncStorage.getItem('@user_Key');
      console.log('Retrieved Value:', JSON.parse(savedData));
    } catch (e) {
      console.error('Error saving data:', e);
    }
  };
  

  const messageFunction = (phoneNumber, message) => {
    sendSMS.send(
      {
        body: `${message}`,
        recipients: [phoneNumber],
        successTypes: ['sent', 'queued'],
        allowAndroidSendWithoutReadPermission: true,
      },
      (completed, cancelled, error) => {
        console.log(
          'SMS Callback: completed: ' +
            completed +
            ' cancelled: ' +
            cancelled +
            'error: ' +
            error,
        );
      },
    );
  };
  // console.log(phoneNumber,'phoneNumber')
  const checkSavedData = async () => {
    try {
      const savedData = await AsyncStorage.getItem('userData');
      if (savedData) {
        console.log("Saved Data Exists:", JSON.parse(savedData));
      } else {
        console.log("No saved data found");
      }
    } catch (error) {
      console.log("Error fetching saved data:", error);
    }
  };
  

  const clearStorage = async () => {
    await AsyncStorage.clear();
    console.log('AsyncStorage cleared');
  };
  
  // Call this function to check saved data, e.g., on component mount
  useEffect(() => {
    checkSavedData();
  //clearStorage();
  }, []);
  // console.log(phoneNumber,'phoneNumber')
  // console.log(CountryCodeValue,'CountryCodeValue')
  // console.log(CountryId,'CountryId')


  
    global.emailotp=Email;
    console.log(global.emailotp,'global.emailotp')

console.log(city,'city');

  // const saveDataToAsyncStorage = async () => {

    
  //   const userData = {
  //     Firstname: firstname,
  //     LastName: lastname,
  //     Email: Email,
  //     PhoneNumber: phoneNumber,
  //     Address: address,
  //     City: city,
  //     zipcode: zipcode,
  //     State: state,
  //     orgnaizationTitle: organizationTitle,
  //     departmentname: departmentName,
  //     noannaualevent:noAnnualEvents,
  //     description: description,
  //     formatedate:formatedate,
  //     CountryCodeValue:CountryCodeValue,
  //     CountryId:CountryId,
  //     gender:gender,
  //     image:image,
  //     usertype:usertype,

  //   };

  //   try {
  //     await AsyncStorage.setItem('userData', JSON.stringify(userData));
  //     console.log('Data saved successfully!');
      
  //     // After saving data, navigate to Step 2
  //     navigation.navigate('Step2'); // Assuming "Step2" is the name of the next screen in your navigation stack

  //   } catch (error) {
  //     console.error('Error saving data to AsyncStorage:', error);
  //   }
  // };
// console.log(maleChecked,'maleChecked')
  
const saveDataToAsyncStorage = async () => {
  // Define the user data object
  const userData = {
    Firstname: firstname,
    LastName: lastname,
    Email: Email,
    PhoneNumber: phoneNumber,
    Address: address,
    City: city,
    zipcode: zipcode,
    State: state,
    orgnaizationTitle: organizationTitle,
    departmentname: departmentName,
    noannaualevent: noAnnualEvents,
    description: description,
    formatedate: formatedate,
    CountryCodeValue: CountryCodeValue,
    CountryId: CountryId,
    gender: gender,
    image: image,
    usertype: usertype,
    aboutme:aboutme,
    occupation:occupation,
    qualification:qualification,


  };

  try {
    // Validate the user data using the Yup schema
    await SignupValidationSchema.validate(userData, { abortEarly: false });

    // If validation is successful, save the data to AsyncStorage
    await AsyncStorage.setItem('userData', JSON.stringify(userData));
    console.log('Data saved successfully!',userData);
    
    // Navigate to Step 2 after saving the data
    navigation.navigate('Step2');
  } catch (error) {
    if (error instanceof yup.ValidationError) {
      // Handle validation errors
      console.error('Validation Errors:', error.errors);
      // You can display error messages to the user as needed
      alert('Validation Error: ' + error.errors.join(', '));
    } else {
      console.error('Error saving data to AsyncStorage:', error);
    }
  }
};
  return (
    <Formik
      initialValues={{
        Firstname: '',
        LastName: '',
        Email: '',
        PhoneNumber: '',
       // streetname: '',
        //districtname: '',
        zipcode: '',
       // preference:'',
       // organizationtitle:'',
        departmentname:'',
        description:'',
        //buildingnumber: '',
        City: '',
       // long: '',
        //lat: '',
        Address:'',
        eventscount: usertype === 1 ? '' : 0,
        orgnaizationTitle: usertype === 1 ? '' : 'null',
        State:'',
        noannaualevent:'',

        imageUri:'', // Pass the formatted date
        birthYear:'',
        birthmonth:'',
        birthDate:'',

      }}
      onSubmit={values => {
        console.log(values,'onsubmitvalues');
        console.log('Firstname:', values.Firstname);
        console.log('LastName:', values.LastName);
        console.log('Formik values:', values);
        setFirstname(values.Firstname);
        console.log('Firstname:', values.Firstname);
        
        showToast("Data saved successfully!");
        const formattedDate = `${values.birthYear}-${getMonthNumber(values.birthMonth)}-${values.birthDate}`;
        console.log(formattedDate, 'Formatted Date');

        dispatch(setEmail(values.Email));
        storeData(
          values.Firstname,
          values.LastName,
          values.Email,
          values.PhoneNumber,
          values.City,
        //  values.districtname,
          //values.streetname,
          values.eventscount,
          values.orgnaizationTitle,
         // values.lat,
          //values.long,
          CountryCodeValue,
          CountryId,
          //values.buildingnumber,
          values.zipcode,
          //values.preference,
         // values.organizationtitle,
          values.departmentname,
          values.description,
          values.Address,
          values.State,
          values.noannaualevent,
          image?.uri, // Pass the image URI
          values.birthDate,
          values,birthMonth,
          values.birthYear,
          formattedDate // Pass the formatted date
        );
        navigation.navigate('Step2');
        // messageFunction('03155760623', 'Message OTP');
      }}
      validationSchema={''}>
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
              <Text style={styles.textforget}>Create Account</Text>

              <View
              style={{
                position: 'relative',
                flex: 1,
              }}>
              {!image ? (
                <Image
                  source={require('./../Assets/profile_image.png')}
                  style={{
                    width: 120,
                    height: 120,
                    alignSelf: 'center',
                    marginVertical: 15,
                    borderWidth: 3,
                    borderColor: color.white,
                    borderRadius: 120,
                  }}
                />
              ) : (
                <Image
                  source={{uri: image.uri}}
                  style={{
                    width: 120,
                    height: 120,
                    alignSelf: 'center',
                    marginVertical: 15,
                    borderRadius: 120,
                  }}
                />
              )}
              <TouchableOpacity
                onPress={onGallery}
                style={{
                  backgroundColor: color.white,
                  width: 40,
                  height: 40,
                  borderRadius: 40,
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'absolute',
                  marginTop: 100,
                  marginLeft: 200,
                }}>
                <Icon name="camera" size={25} color={color.black} />
              </TouchableOpacity>
            </View>


              <View style={styles.inputContainer}>
                <View style={styles.inputContent}>
                <NameInput
                style={styles.inputStyle}
                placeholder="First Name"
                placeholderTextColor="#444444"
                onChangeText={text => {
                  handleChange('Firstname')(text); // Update Formik
                  setFirstname(text); // Update useState
                }}
                value={values.Firstname}
                onBlur={() => setFieldTouched('Firstname')}
                imageSource={icons.user}
              />

                </View>

                <View style={styles.inputContent}>
                <NameInput
  style={styles.inputStyle}
  placeholder="Last Name"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('LastName')(text); // Update Formik
    setLastname(text); // Update useState
  }}
  value={values.LastName}
  onBlur={() => setFieldTouched('LastName')}
  imageSource={icons.user}
/>
                </View>
              </View>
              {touched.LastName && errors.LastName && (
                <Text style={styles.validationerror}>{errors.LastName}</Text>
              )}
              <View style={styles.inputCont}>
              <C_TextInput
  style={styles.inputStyle}
  placeholder="Email Address"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('Email')(text); // Update Formik
    setemail(text); // Update useState
  }}
  value={values.Email}
  onBlur={() => setFieldTouched('Email')}
/>
              </View>
              {touched.Email && errors.Email && (
                <Text style={styles.validationerror}>{errors.Email}</Text>
              )}


                <View style={styles.gender}>
                <View>
                  <Text style={styles.loginText1}>Gender</Text>
                </View>
                <View style={styles.gender1}>
                <CheckBox1
        value={gender === 0}  // If gender is 0, male is checked
        onValueChange={() => {
          setGender(0); // Set gender to 0 (Male)
          setFieldValue('gender', 0); // Update Formik value
           // Save gender to AsyncStorage
        }}
      />
                  <Text style={styles.loginText1}> Male </Text>
                  <CheckBox1
        value={gender === 1}  // If gender is 1, female is checked
        onValueChange={() => {
          setGender(1); // Set gender to 1 (Female)
          setFieldValue('gender', 1); // Update Formik value
         // Save gender to AsyncStorage
        }}
      />
                  <Text style={styles.loginText1}> Female </Text>
                </View>
              </View>
              {touched.gender && errors.gender && (
                <Text
                  style={{
                    color: 'red',
                    fontSize: 12,
                    marginLeft: 10,
                    alignSelf: 'flex-end',
                    bottom: 12,
                  }}>
                  {errors.gender}
                </Text>
              )}

               {/* //datadropdownr */}
<View style={styles.inputContainer}>
                {/* <View style={styles.inputContent}>
                  <SelectMonthDropdown
                    defaultButtonText={'Birth Month'}
                    onSelect={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthmonth', selectedItem);
                    }}
                  />
                </View> */}

                  <View style={styles.inputContent1}>
                  {/* <SelectDateDropdown
                    onSelectDay={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthDate', selectedItem);
                    }}
                    onSelectMonth={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthmonth', selectedItem);
                    }}
                    onSelectYear={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthYear', selectedItem);
                    }}
                    //defaultButtonText={'Birth Date'}
                    onSelect={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthYear', selectedItem);
                      setFieldValue('birthDate', selectedItem);
                      setFieldValue('birthMonth', selectedItem);


                    }}
                  /> */}

                {/* <SelectDateDropdown
                  onSelectDay={(selectedItem, index) => {
                    console.log(selectedItem);
                    setFieldValue('birthDate', selectedItem);
                  }}
                  onSelectMonth={(selectedItem, index) => {
                    console.log(selectedItem);
                    setFieldValue('birthmonth', selectedItem);
                  }}
                  onSelectYear={(selectedItem, index) => {
                    console.log(selectedItem);
                    setFieldValue('birthYear', selectedItem);
                  }}
                  onSelect={(selectedItem, index) => {
                    console.log(selectedItem);
                    const selectedDay = values.birthDate || ''; 
                    const selectedMonth = getMonthNumber(values.birthmonth) || ''; 
                    const selectedYear = selectedItem || ''; 

                 
                    const formattedDate = `${selectedYear}-${selectedMonth}-${selectedDay}`;
                    console.log(formattedDate); 
                    
                    setFieldValue('birthYear', selectedYear);
                    setFieldValue('birthDate', selectedDay);
                    setFieldValue('birthMonth', selectedMonth);
                  }}
                /> */}


<SelectDateDropdown
        onSelectDay={(selectedItem) => {
          console.log('Selected Day:', selectedItem);
          setDate(selectedItem); // Update the day in useState
        // Format the date
        }}
        onSelectMonth={(selectedItem) => {
          console.log('Selected Month:', selectedItem);
          setMonth(selectedItem); // Update the month in useState
           // Format the date
        }}
        onSelectYear={(selectedItem) => {
          console.log('Selected Year:', selectedItem);
          setYear(selectedItem); // Update the year in useState
         // Format the date
        }}
      />
     

                

                </View>               


                {/* <View style={styles.inputContent}>
                  <SelectYearDropdown
                    defaultButtonText={'Birth Year'}
                    onSelect={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthYear', selectedItem);
                    }}
                  />
                </View> */}
               


              </View>

              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                {touched.birthmonth && errors.birthmonth && (
                  <Text style={styles.validationerror}>
                    {errors.birthmonth}
                  </Text>
                )}
                {touched.birthYear && errors.birthYear && (
                  <Text style={styles.validationerror}>{errors.birthYear}</Text>
                )}
              </View>

              <View style={styles.phoneContent}>
                <View style={styles.container}>
                  <PhoneInput
                    ref={phoneInput}
                    defaultValue={phoneNumber}
                    onSelectCountry={values => {
                      setCountryId(phoneInput.current.getCountryCode());
                      setCountryCode(values);
                    }}
                    containerStyle={styles.phoneContainer}
                    textContainerStyle={styles.textInput}
                    onPressConfirm={v => {
                      console.log(v);
                    }}
                    textStyle={styles.codeStyle}
                    flagStyle={styles.flagImg}
                    // defaultCountry="us"
                    defaultCode="DM"
                    layout="second"
                    withShadow
                    initialCountry="us"
                    autoFocus
                  />
                </View>



                

                <View style={[styles.inputViewphoneno, styles.inputsetting]}>
                <TextInput
  style={styles.TextInputSty}
  placeholder="Phone number"
  placeholderTextColor="#444444"
  keyboardType="numeric"
  onChangeText={text => {
    handleChange('PhoneNumber')(text); // Update Formik
    setPhoneNumber(text); // Update useState
  }}
  value={values.PhoneNumber}
  onBlur={() => setFieldTouched('PhoneNumber')}
/>
                </View>
              </View>

              {/* <View style={styles.inputCont}>
                <C_TextInput
                  icon="home"
                  style={styles.inputStyle}
                  placeholder="City"
                  placeholderTextColor="#444444"
                  onChangeText={handleChange('City')}
                  value={values.Address}
                  onBlur={() => setFieldTouched('City')}
                />
              </View>
              {touched.City && errors.City && (
                <Text style={styles.validationerror}>{errors.City}</Text>
              )} */}
              {/* //Change from here */}
              {/* <View style={styles.inputCont}>
                <C_TextInput
                  style={styles.inputStyle}
                  placeholder="Street"
                  placeholderTextColor="#444444"
                  onChangeText={handleChange('streetname')}
                  value={values.Address}
                  onBlur={() => setFieldTouched('streetname')}
                />
              </View>
              {touched.streetname && errors.streetname && (
                <Text style={styles.validationerror}>{errors.streetname}</Text>
              )} */}


              {/* <View style={styles.inputCont}>
                <C_TextInput
                  style={styles.inputStyle}
                  placeholder="Building/Appartment"
                  placeholderTextColor="#444444"
                  onChangeText={handleChange('buildingnumber')}
                  value={values.Address}
                  onBlur={() => setFieldTouched('buildingnumber')}
                />
              </View>
              {touched.buildingnumber && errors.buildingnumber && (
                <Text style={styles.validationerror}>
                  {errors.buildingnumber}
                </Text>
              )} */}

              {/* <View style={styles.inputCont}>
                <C_TextInput
                  style={styles.inputStyle}
                  placeholder="District Name"
                  placeholderTextColor="#444444"
                  onChangeText={handleChange('districtname')}
                  value={values.Address}
                  onBlur={() => setFieldTouched('districtname')}
                />
              </View>
              {touched.districtname && errors.districtname && (
                <Text style={styles.validationerror}>
                  {errors.districtname}
                </Text>
              )} */}
              <View style={styles.inputCont}>
              <C_TextInput
  style={styles.inputStyle}
  placeholder="Address"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('Address')(text); // Update Formik
    setAddress(text); // Update useState
  }}
  value={values.Address}
  onBlur={() => setFieldTouched('Address')}
  imageSource={icons.locationad}
/>
              </View>
              {touched.Address && errors.Address && (
                <Text style={styles.validationerror}>{errors.Address}</Text>
              )}
    <View style={styles.inputCont}>
    <View style={styles.inputContainer}>
                <View style={styles.inputContent}>
                  <NameInput
                    style={styles.inputStyle}
                    placeholder="City"
                    placeholderTextColor="#444444"
                    onChangeText={text => {
                      handleChange('City')(text); // Update Formik
                      setCity(text); // Update useState
                    }}
                    value={values.City}
                    onBlur={() => setFieldTouched('City')}
                    imageSource={icons.city}
                  />
                </View>

                <View style={styles.inputContent}>
                <NameInput
  style={styles.inputStyle}
  placeholder="Zip Code"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('zipcode')(text); // Update Formik
    setZipcode(text); // Update useState
  }}
  value={values.zipcode}
  imageSource={icons.zipid}
/>
                </View>
              </View>
              {touched.zipcode && errors.zipcode && (
                <Text style={styles.validationerror}>{errors.zipcode}</Text>
              )}



    {/* <C_TextInput
                    style={{width: '100%'}}
                    placeholder="Organization Title"
                    placeholderTextColor="#444444"
                    onChangeText={handleChange('orgnaizationTitle')}
                    value={values.orgnaizationTitle}
                    onBlur={() => setFieldTouched('orgnaizationTitle')}
                  />
                  {touched.orgnaizationTitle && errors.orgnaizationTitle && (
                    <Text style={styles.validationerror}>
                      {errors.orgnaizationTitle}
                    </Text>
                  )} */}



<C_TextInput
  style={styles.inputStyle}
  placeholder="State"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('State')(text); // Update Formik
    setState(text); // Update useState
  }}
  value={values.State}
  onBlur={() => setFieldTouched('State')}
  imageSource={icons.state}
/>
                   {touched.State && errors.State && (
                <Text style={styles.validationerror}>{errors.State}</Text>
              )}
<C_TextInput
  style={styles.inputStyle}
  placeholder="About"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('aboutme')(text); // Update Formik
    setabutme(text); // Update useState
  }}
  value={values.aboutme}
  onBlur={() => setFieldTouched('aboutme')}
  imageSource={icons.state}
/>
                   {touched.State && errors.State && (
                <Text style={styles.validationerror}>{errors.State}</Text>
              )}
              <C_TextInput
  style={styles.inputStyle}
  placeholder="Occupation"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('occupation')(text); // Update Formik
    setoccupation(text); // Update useState
  }}
  value={values.occupation}
  onBlur={() => setFieldTouched('occupation')}
  imageSource={icons.state}
/>
                   {touched.State && errors.State && (
                <Text style={styles.validationerror}>{errors.State}</Text>
              )}
              <C_TextInput
  style={styles.inputStyle}
  placeholder="Qualification"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('qualification')(text); // Update Formik
    setqualification(text); // Update useState
  }}
  value={values.qualification}
  onBlur={() => setFieldTouched('qualification')}
  imageSource={icons.state}
/>
                   {touched.State && errors.State && (
                <Text style={styles.validationerror}>{errors.State}</Text>
              )}

              </View>
           

              {usertype === 1 ? (
                <View style={styles.inputCont}>
                     <C_TextInput
  style={{ width: '100%' }}
  placeholder="Organization Title"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('orgnaizationTitle')(text); // Update Formik
    setOrganizationTitle(text); // Update useState
  }}
  value={values.orgnaizationTitle}
  onBlur={() => setFieldTouched('orgnaizationTitle')}
/>
                  {touched.orgnaizationTitle && errors.orgnaizationTitle && (
                    <Text style={styles.validationerror}>
                      {errors.orgnaizationTitle}
                    </Text>
                  )}

<C_TextInput
  style={{ width: '100%' }}
  placeholder="Department Name"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('departmentname')(text); // Update Formik
    setDepartmentName(text); // Update useState
  }}
  value={values.departmentname}
  onBlur={() => setFieldTouched('departmentname')}
/>
                  {touched.departmentname && errors.departmentname && (
                    <Text style={styles.validationerror}>
                      {errors.departmentname}
                    </Text>
                  )}
               <C_TextInput
  style={{ width: '100%' }}
  placeholder="Number of Annual events"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('noannaualevent')(text); // Update Formik
    setNoAnnualEvents(text); // Update useState
  }}
  value={values.noannaualevent}
  onBlur={() => setFieldTouched('noannaualevent')}
/>
                  {touched.noannaualevent && errors.noannaualevent && (
                    <Text style={styles.validationerror}>
                      {errors.noannaualevent}
                    </Text>
                  )}

<C_TextInput
  style={styles.inputStyle}
  placeholder="Description"
  placeholderTextColor="#444444"
  onChangeText={text => {
    handleChange('description')(text); // Update Formik
    setDescription(text); // Update useState
  }}
  value={values.description}
  onBlur={() => setFieldTouched('description')}
/>
                   {touched.description && errors.description && (
                <Text style={styles.validationerror}>{errors.description}</Text>
              )}
                  
                  
                 
                </View>
                
              ) : null}

              {touched.PhoneNumber && errors.PhoneNumber && (
                <Text
                  style={{
                    color: 'red',
                    fontSize: 12,
                    marginLeft: 40,
                    alignSelf: 'center',
                  }}>
                  {errors.PhoneNumber}
                </Text>
              )}

              {/* <View style={styles.gender}>
                <View>
                  <Text style={styles.loginText1}>Gender</Text>
                </View>
                <View style={styles.gender1}>
                  <CheckBox1
                    value={maleChecked}
                    onValueChange={() => {
                      handleMaleCheck();
                      setFieldValue('gender', 0);
                    }}
                  />
                  <Text style={styles.loginText1}> Male </Text>
                  <CheckBox1
                    value={femaleChecked}
                    onValueChange={() => {
                      handleFemaleCheck();
                      setFieldValue('gender', 1);
                    }}
                  />
                  <Text style={styles.loginText1}> Female </Text>
                </View>
              </View>
              {touched.gender && errors.gender && (
                <Text
                  style={{
                    color: 'red',
                    fontSize: 12,
                    marginLeft: 10,
                    alignSelf: 'flex-end',
                    bottom: 12,
                  }}>
                  {errors.gender}
                </Text>
              )}
              <View style={styles.inputContainer}>
                <View style={styles.inputContent}>
                  <SelectMonthDropdown
                    defaultButtonText={'Birth Month'}
                    onSelect={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthmonth', selectedItem);
                    }}
                  />
                </View>
                <View style={styles.inputContent}>
                  <SelectYearDropdown
                    defaultButtonText={'Birth Year'}
                    onSelect={(selectedItem, index) => {
                      console.log(selectedItem);
                      setFieldValue('birthYear', selectedItem);
                    }}
                  />
                </View>
              </View>

              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                {touched.birthmonth && errors.birthmonth && (
                  <Text style={styles.validationerror}>
                    {errors.birthmonth}
                  </Text>
                )}
                {touched.birthYear && errors.birthYear && (
                  <Text style={styles.validationerror}>{errors.birthYear}</Text>
                )}
              </View> */}

              {/* <TouchableOpacity
                style={styles.loginBtn}
                onPress={async () => {
                  const hasPermission = await requestLocationPermission();
                  if (!hasPermission) {
                    return;
                  }
                  Geolocation.getCurrentPosition(
                    async position => {
                      setFieldValue('lat', position.coords.latitude);
                      setFieldValue('long', position.coords.longitude);

                      console.log('Position....... Called.......', position);
                    },
                    error => {
                      Alert.alert(`Code ${error.code}`, error.message);
                      //setLocation(null);
                    },
                    {
                      accuracy: {
                        android: 'high',
                        ios: 'best',
                      },
                      enableHighAccuracy: true,
                      timeout: 15000,
                      maximumAge: 10000,
                      distanceFilter: 0,
                      forceRequestLocation: true,
                      forceLocationManager: false,
                      showLocationDialog: true,
                    },
                  );
                }}>
                <Text style={styles.loginText}>Set Current Location</Text>
              </TouchableOpacity> */}

              {touched.long && errors.long && (
                <Text style={{color: 'red', fontSize: 12, alignSelf: 'center'}}>
                  {errors.long}
                </Text>
              )}
              <TouchableOpacity style={styles.loginBtn} onPress={saveDataToAsyncStorage}>
                <Text style={styles.loginText}>Next</Text>
              </TouchableOpacity>

              <View style={styles.accountCont}>
                <Text style={styles.accText}>Already have account?</Text>
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('LoginScreen');
                  }}>
                  <Text style={styles.register}>Login</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </ImageBackground>
        </View>
      )}
    </Formik>
  );
};

export default Step1;

const styles = StyleSheet.create({
  inputView: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '85%',
    height: 45,
    marginLeft: 30,
    fontSize: 20,
  },

  checkboxStyle: {
    backgroundColor: 'transparent',
  },
  textforget: {
    color: color.btnColor,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    marginTop: 50,
  },
  loginText: {
    color: 'black',
    fontWeight: 'bold',
    marginLeft: 0,
  },
  marginsecondinput: {
    marginTop: 5,
  },
  textforget1: {
    marginTop: 25,
    fontFamily: 'Georgia, serif',
    color: color.default,
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
  },

  loginBtn: {
    marginTop: 25,
    width: '50%',
    borderRadius: 6,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.btnColor,
    alignSelf: 'center',
  },
  loginText: {
    color: 'white',
    fontWeight: 'bold',
  },
  iconsinputsetting: {
    marginTop: 10,
    marginLeft: 10,
    marginRight: 8,
  },
  inputsetting: {
    flexDirection: 'row',
  },
  ishide: {
    marginLeft: 150,
  },
  ishide2: {
    marginLeft: 97,
  },
  inputViewoptioncountry: {
    backgroundColor: '#fff',
    borderRadius: 6,
    width: '30%',
    fontSize: 18,
    paddingHorizontal: 5,
  },
  inputViewphoneno: {
    backgroundColor: '#fff',
    borderRadius: 6,
    width: '67%',
    height: normalize(55),
    marginLeft: 10,
    fontSize: 20,
  },
  phoneContent: {
    flexDirection: 'row',
    marginTop: 5,
  },
  inputView1: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '37%',
    height: 45,
    marginLeft: '9%',
    fontSize: 20,
  },
  gender: {
    marginTop: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  gender1: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  loginText1: {
    color: color.default,
    fontSize: 15,
    marginLeft: 2,
  },
  maleText: {
    marginLeft: 15,
    backgroundColor: 'transparent',
  },
  validationerror: {
    marginBottom: 1,
    marginTop: -4,
    color: 'red',
    fontSize: 12,
    marginLeft: 10,
  },
  accText: {
    alignItems: 'center',
    fontSize: 15,
    color: color.default,
  },
  accountCont: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  register: {
    fontSize: 18,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    color: color.btnColor,
    paddingLeft: 5,
  },
  contentStyle: {
    marginTop: 30,
    width: '90%',
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  inputContainer: {
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  inputContent: {
    width: '49%',
  },
  inputContent1: {
    width: '94%',
  },

  backgroundImg: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  phoneContainer: {
    marginTop: 7,
  },
  TextInputSty: {
    fontSize: 15,
    color: color.default,
    paddingLeft: 10,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.white,
    borderRadius: 6,
    paddingLeft: 5,
  },
  phoneContainer: {
    width: '100%',
    height: 50,
  },

  textInput: {
    fontSize: 12,
  },
  flagImg: {
    height: normalize(33),
    width: normalize(50),
  },
  codeStyle: {
    fontSize: 14,
  },
});
