import { View, Text, Image, TouchableOpacity ,TextInput,StyleSheet,ToastAndroid} from 'react-native';
import React ,{useRef}from 'react';
import Header from '../Component/Header';
import CustomActiveCard from '../Component/customActiveCard';
import color from '../Assets/colors/colors';
import Icon from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { useState,useEffect } from 'react';
import Modal from 'react-native-modal';
import Entypo from 'react-native-vector-icons/Entypo'
import PhoneInput, {getCountryCallingCode} from 'react-native-phone-input';
import normalize from 'react-native-normalize';
import SelectMonthDropdown from '../Component/input/BirthMonthDropDown';
import SelectYearDropdown from '../Component/input/BirthYearDropDown';
import { Picker } from '@react-native-picker/picker';
const OrgsideActiveCardScreen = () => {
    const navigation = useNavigation();
    const [isModalVisible, setModalVisible] = useState(false);
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };
    const [maleChecked, setMaleChecked] = useState(false);
    const [femaleChecked, setFemaleChecked] = useState(false);
    const [code, setCode] = useState(1234);
    const [phoneNumber, setPhoneNumber] = React.useState('');
    const phoneInput = useRef(null);
    const [CountryCodeValue, setCountryCode] = useState('us');
    const [CountryId, setCountryId] = useState('1');
    const [message,setmessage] = useState([]);
    const [roles, setRoles] = useState([]);
    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedRoleId, setSelectedRoleId] = useState(null);
    // Math.floor(1000 + Math.random() * 9000)
    const handleMaleCheck = () => {
      setMaleChecked(true);
      setFemaleChecked(false);
    };
  
    const handleFemaleCheck = () => {
      setMaleChecked(false);
      setFemaleChecked(true);
    };
  
    const [error, setError] = useState(null);
    // console.log(global.orgeventid,'global.orgeventid')
  
    useEffect(() => {
      const fetchRoles = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Cookie", "PHPSESSID=f3odp7jbilfq0205c2il2hju8e");
  
        const requestOptions = {
          method: "GET",
          headers: myHeaders,
          redirect: "follow",
        };
  
        try {
          const response = await fetch(
            `https://fisdemoprojects.com/volmanNew/api/event-roles?event_id=${global.orgeventid}`,
            requestOptions
          );
          // const response = await fetch(
          //   `https://fisdemoprojects.com/volmanNew/api/add-new-role.php?event_id=${global.orgeventid}`,
          //   requestOptions
          // );
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
  
          const result = await response.json();
          console.log(result, "event_roles");
  
          // Check if event_roles exists and is an array
          if (result.event_roles && Array.isArray(result.event_roles)) {
            const roleOptions = result.event_roles.map(role => ({
              id: role.id,
              title: role.role_title,
            }));
            setRoles(roleOptions);
          } else {
            throw new Error("Invalid response: event_roles is missing or not an array");
          }
        } catch (error) {
          console.error("Error fetching roles:", error);
          setError(error.message); // Store error message in state
        }
      };
  
      fetchRoles();
    }, []);
  
    const handleRoleSelection = (itemValue) => {
      setSelectedRole(itemValue);
    };
  
    const handleJoinEvent = () => {
      if (selectedRole) {
        const selected = roles.find(role => role.id === selectedRole);
        if (selected) {
          setSelectedRoleId(selected.id);  // Save role.id to state
          ToastAndroid.show(`Joining as ${selected.title}`, ToastAndroid.SHORT);
        }
      } else {
        ToastAndroid.show("Please select a role", ToastAndroid.SHORT);
      }
    };
//     console.log(global.userid,'selectedRoleId');
//     console.log(global.orgeventid,'global.orgeventid');
//     console.log( global.allorgid,' global.allorgid');
//   console.log(selectedRoleId,'selectedRoleId')
    const Eventjoin= async ()=>{
      console.log(selectedRoleId,'selectedRoleId');
      console.log(global.userid,'selectedRoleId');
      console.log(global.orgeventid,'global.orgeventid');
      console.log( global.allorgid,' global.allorgid');
  
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "PHPSESSID=f3odp7jbilfq0205c2il2hju8e");
      
      const formdata = new FormData();
      formdata.append("user_id",global.userid);
      formdata.append("event_id", global.orgeventid);
      formdata.append("role_id",selectedRoleId);
      formdata.append("org_id", global.allorgid);
      
  
      //global.joinedOrgId  global.eventid global.userid
      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: formdata,
        redirect: "follow"
      };
      
      fetch("https://fisdemoprojects.com/volmanNew/api/volunteers/join-event-request", requestOptions)
        .then((response) => response.text())
        .then((result) => console.log(result,'join-event-request'))
      
        .catch((error) => console.error(error));
    };
  
    return (
      <View style={{ flex: 1 }}>
        <Header Text={"evevnt title"} />
        {/* <CustomButtonActive /> */}
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: '44%',
            width: '100%',
          }}>
          {/* <View style={{backgroundColor:'orange',}}></View> */}
          <Image
            source={require('./../Assets/kids.jpg')}
            style={{ width: '80%', height: '40%', marginBottom: 20 }}
          />
          <Text
            style={{
              marginTop: 5,
              color: color.darkBlue,
              fontSize: 19,
              fontWeight: 'bold',
            }}>
            {global.eventtitle}title
          </Text>
          {/* <CustomActiveCard/> */}
        </View>
        <TouchableOpacity
          style={{
            padding: 15,
            width: '100%',
            height: '8%',
            backgroundColor: color.darkBlue,
            flexDirection: 'row',
            justifyContent: 'space-between', // This ensures icons are spaced apart
            alignItems: 'center', // Align items in the center vertically
          }}
          onPress={() => {
            navigation.navigate('volunteerevetnjoindetail');
          }}
        >
          <Text style={{ fontWeight: 'bold', fontSize: 17, color: 'white' }}>
            {global.eventtitle} Details
          </Text>
          <Icon name="arrowright" size={30} color={color.white} />
        </TouchableOpacity>
        {/* <View style={{height: '50%', width: '100%', backgroundColor: 'grey'}}>
          <View
            style={{
              height: '10%',
              padding: 15,
              backgroundColor: 'orange',
              flexDirection: 'row',
              justifyContent: 'space-between', // This ensures views are spaced apart
              alignItems: 'center', // Align items in the center vertically
            }}>
            <View
              style={{
                backgroundColor: 'green',
                alignItems: 'center',
                flexDirection: 'row',
              }}>
              <Image source={require('../../../Assets/calendar-alt.png')} />
              <Text style={{color: 'black'}}>1ate</Text>
            </View>
  
            <View
              style={{
                backgroundColor: 'green',
                alignItems: 'center',
                flexDirection: 'row',
              }}>
              <Image source={require('../../../Assets/calendar-alt.png')} />
              <Text style={{color: 'black'}}>Date</Text>
            </View>
          </View>
        </View> */}
        <View style={{ height: '50%', width: '100%', }}>
          <View
            style={{
              height: '10%',
              // padding: 15,
  
              flexDirection: 'row',
              // justifyContent: 'space-between', // This ensures views are spaced apart
              // alignItems: 'center', // Align items in the center vertically
            }}>
            <View
              style={{
  
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                width: '50%',
                height: '100%',
              }}>
              <Image
                source={require('./../Assets/calendar-alt.png')}
                style={{ height: '55%', width: '10%', tintColor: color.darkBlue }}
              />
              <Text style={{ color: 'black', marginLeft: 5 }}>{global.eventdate}data</Text>
              {/* Adjust margin left to separate text and image */}
            </View>
  
            <View
              style={{
  
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                marginLeft: 0, // Adjust the margin between the two green views
                width: '50%',
              }}>
              <Image
                source={require('./../Assets/calendar-alt.png')}
                style={{ height: '55%', width: '10%', tintColor: color.darkBlue }}
              />
              <Text style={{ color: 'black', marginLeft: 5 }}>{ global.eventenddate}edndate</Text>
            </View>
          </View>
          <View
            style={{
              height: '10%',
              width: '100%',
  
  
              flexDirection: 'row',
              marginLeft: '3%'
            }}>
            <Image
              source={require('./../Assets/location2.png')}
              style={{
                height: '53%',
                width: '4%',
                tintColor: color.darkBlue,
                marginTop: 10,
                marginLeft: 40,
              }}
            />
            <Text style={{ marginTop: 10, marginLeft: 10, color: 'black' }}>
              {global.eventaddress}address
            </Text>
          </View>
  
  
          {/* <TouchableOpacity
            onPress={() => {
              toggleModal();
            }}
  
            style={{
              alignItems: 'center', justifyContent: 'center',
  
              marginTop: '5%',
              marginLeft: '35%', marginRight: 14, width: "30%", height: 50, backgroundColor: '#1d224f', borderRadius: 10, flexDirection: 'row'
  
            }}>
  
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
              SignUp
            </Text>
  
  
          </TouchableOpacity> */}
  
  
        {/* <View style={{ marginLeft: 22 }}>
          <Text style={{color:'black'}}>Select Role</Text>
          <Picker
            selectedValue={selectedRole}
            onValueChange={handleRoleSelection}
          >
            <Picker.Item label="Choose a role..." value={null} style={{ color: 'black' }} />
            {roles.map((role) => (
              <Picker.Item key={role.id} label={role.title} value={role.id} />
            ))}
          </Picker>
        </View> */}
       
      
  
  
  
{/*       
          <TouchableOpacity
            onPress={() => {
              // toggleModal();
            //   Eventjoin();
            //   handleJoinEvent();
  
            }}
  
            style={{
              alignItems: 'center', justifyContent: 'center',
  
              marginTop: '5%',
              marginLeft: '35%', marginRight: 14, width: "30%", height: 50, backgroundColor: '#1d224f', borderRadius: 10, flexDirection: 'row'
  
            }}>
  
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
              Join Event
            </Text>
  
  
          </TouchableOpacity> */}
  
          <Modal
            transparent={true}
            isVisible={isModalVisible}
          //style={styles.modalContainer}
          >
     <View
              style={{ backgroundColor: color.btnColor, height: '8%', width: '100%', borderTopRightRadius: 10, borderTopLeftRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10 }}
            >
              <Text
                style={{ color: 'white', fontWeight: 'bold', fontSize: 22 }}
              >
                Signup Volunteer
              </Text>
              <TouchableOpacity
                onPress={() => toggleModal(false)}
                style={{}}>
                <Entypo
                  name="cross"
                  size={24}
                  color="white"
                />
  
              </TouchableOpacity>
            </View>
  
            <View
              style={{ backgroundColor: 'white', height: '65%',width:'100%',alignItems:'center',justifyContent:'center'  }}>
             <View
             style={{width:'80%',height:40,backgroundColor:"lightgrey",borderRadius:5,marginBottom:10}}
             >
                 <TextInput
                  placeholder='Name'
                 />
             </View>
             <View
             style={{width:'80%',height:40,backgroundColor:"lightgrey",borderRadius:5,marginBottom:10}}
             > 
             <TextInput
                  placeholder='Email'
                 />
  
             </View>
             <View
             style={{width:'80%',height:40,backgroundColor:"lightgrey",borderRadius:5,marginBottom:10}}
             >
  <TextInput
                  placeholder='Gender'
                 />
             </View>
             <View style={styles.inputContainer}>
                  <View style={styles.inputContent}>
                    <SelectMonthDropdown
                      defaultButtonText={'Birth Month'}
                      
                      onSelect={(selectedItem, index) => {
                        console.log(selectedItem);
                       // setFieldValue('birthmonth', selectedItem);
                      }}
                    />
                  </View>
                  <View style={styles.inputContent}>
                    <SelectYearDropdown
                      defaultButtonText={'Birth Year'}
                      onSelect={(selectedItem, index) => {
                        console.log(selectedItem);
                        //setFieldValue('birthYear', selectedItem);
                      }}
                    />
                  </View>
                </View>
  
                {/* <View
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
                     
                    />
                  </View>
                </View>
  
  
  
             <View
             style={{width:'80%',height:40,backgroundColor:"lightgrey",borderRadius:5,marginBottom:10,marginTop:10}}
             >
  <TextInput
                  placeholder='Country'
                 />
             </View>
           
  
              <TouchableOpacity
                onPress={() => {
                  toggleModal(false
  
                  );
                }} style={{
                  alignItems: 'center', justifyContent: 'center',width: "35%", height: 50, backgroundColor: '#1d224f', borderRadius: 10,}}>
   
  
  
  
  
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
                  Done
                </Text>
  
  
              </TouchableOpacity>
  
              {/* <View style={{ marginBottom: '5%' }} /> */}
            </View>
          </Modal>
  
        </View>
  
      </View>
    );
  };
  
  export default OrgsideActiveCardScreen;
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
      backgroundColor: 'lightgrey',
      borderRadius: 6,
      width: '30%',
      fontSize: 18,
      paddingHorizontal: 5,
    },
    inputViewphoneno: {
      backgroundColor: 'lightgrey',
      borderRadius: 6,
      width: '67%',
      height: normalize(50),
      marginLeft: 10,
      fontSize: 20,
  
      
    },
    phoneContent: {
      flexDirection: 'row',
      marginTop: 5,
    
      width:'80%'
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
      width: '80%',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      
      
      
    },
    inputContent: {
      width: '49%',
    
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
      backgroundColor:'lightgrey',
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