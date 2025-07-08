import { View, Text, Image, TouchableOpacity ,TextInput,StyleSheet,ToastAndroid,Dimensions,FlatList,ScrollView} from 'react-native';
import React ,{useRef}from 'react';
import Header from '../../../Component/Header';
import CustomButtonActive from '../../../Component/customButtonActiveCard';
import color from '../../../Assets/colors/colors';
import Icon from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import NameInput from '../../../Component/input/NameInput';
import { useState,useEffect } from 'react';
import Modal from 'react-native-modal';
import { height, width } from 'react-native-dimension';

import C_TextInput from '../../../Component/input/input';
import Entypo from 'react-native-vector-icons/Entypo'
import PhoneInput, {getCountryCallingCode} from 'react-native-phone-input';
import normalize from 'react-native-normalize';
import SelectMonthDropdown from '../../../Component/input/BirthMonthDropDown';
import SelectYearDropdown from '../../../Component/input/BirthYearDropDown';
import { Picker } from '@react-native-picker/picker';
import { TEST_ID } from 'react-native-gifted-chat';
const OrgActiveCardScreen = ({route}) => {
  const {
    orgeventtitle,
    orgeventdate,
    orgeventenddate,
    orgeventaddress,
    orgeventdescription,
    orgeventid,
  } = route.params;
  const navigation = useNavigation();
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const [isModalVisible1, setModalVisible1] = useState(false);
  const toggleModal1 = () => {
    setModalVisible1(!isModalVisible1);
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
  const [roles1, setRoles1] = useState([]);
  const [selectedtitle, setSelectedtitel] = useState(null);

  const { width, height } = Dimensions.get('window');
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
  console.log(global.orgeventid,'global.orgeventid')

  useEffect(() => {
    console.log(orgeventtitle, 'orgTitle');
    // console.log(orgeventid, 'orgTitle');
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
          `https://fisdemoprojects.com/volmanNew/api/event-roles?event_id=${orgeventid}`,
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
    fetchRoleTimeSlots(itemValue); // Pass the selected role ID directly
  
  };

  const fetchRoleTimeSlots = async (roleId) => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=gj21df5bmv5ok2n8678jchup4e");
  
    const formdata = new FormData();
    formdata.append("role_id", roleId);

  
    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: formdata,
      redirect: "follow",
    };
  
    try {
      const response = await fetch(
        "https://fisdemoprojects.com/volmanNew/api/role-timeSlots",
        requestOptions
      );
  
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
  
      const result = await response.json(); // Assuming the response is JSON
      setRoles1(result.event_roles || []); // Safely set the event roles
      console.log(result,'timeslote'); // Log the result
      return result; // Return the parsed result
    } catch (error) {
      console.error("Fetch error:", error);
      throw error; // Propagate the error for handling by the caller
    }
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



  console.log(global.userid,'userid');
  console.log(global.orgeventid,'global.orgeventid');
  console.log( global.allorgid,' global.allorgid');
console.log(selectedRoleId,'selectedRoleId')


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
    formdata.append("role_id",'12');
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
  const eventData = [
    {
      id: 1,
      title: "Community Cleanup",
      total_volunteers: 25,
      city: "New York",
      start_time: "10:00 AM",
      end_time: "2:00 PM",
      event_date: "2024-12-01",
      email: "cleanup@example.com",
      phone: "123-456-7890",
      image: "cleanup.jpg",
    },
    {
      id: 2,
      title: "Tree Planting",
      total_volunteers: 15,
      city: "Los Angeles",
      start_time: "9:00 AM",
      end_time: "12:00 PM",
      event_date: "2024-12-05",
      email: "treeplanting@example.com",
      phone: "987-654-3210",
      image: "treeplanting.jpg",
    },
    {
      id: 3,
      title: "Food Drive",
      total_volunteers: 30,
      city: "Chicago",
      start_time: "11:00 AM",
      end_time: "3:00 PM",
      event_date: "2024-12-10",
      email: "fooddrive@example.com",
      phone: "555-123-4567",
      image: "fooddrive.jpg",
    },
  ];
  
  const renderEvent = (event) => {
  
    return (
      <ScrollView key={event.id} style={{}}>
        <TouchableOpacity 
          style={styles.card} 
          onPress={() => {

 // navigation.navigate('Volboteventdetails'); 
            // Define your onPress action here, for example, navigating to a detail screen or showing more information
          }}
        >
          <View style={styles.contentImg}>
            <View
            style={{
              alignItems:'center',justifyContent:'center',alignContent:'center'
            }}
            >
              <Text
              style={{color:'white',fontSize:15,fontWeight:'bold'}}
              >
                {/* Dec {'\n'}02{'\n'}2023 */}
                {event.date || "No Date"}
              </Text>
            </View>
           
          </View>
          <View style={styles.contentContainer}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between',width:'90%' }}>
              <Text style={styles.textheading}>{event.title}</Text>
              <View style={{ flexDirection: 'row' }}>
                
                {/* <Text style={{ fontWeight: 'bold', color: 'black' }}>{event.total_volunteers || 0}</Text> */}
              </View>
            </View>
            <View style={{ flexDirection: 'row', paddingTop: 18 }}>
              {/* <Icon name="location-on" size={20} style={styles.iconStyle} /> */}
              <Text style={styles.iconText}>{event.start_time}-{event.end_time}</Text>
              <View style={{ width: 22 }}></View>
             
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '95%', marginTop: '5%' }}>
              <View style={styles.iconCont}>
                {/* <Icon name="calendar-today" size={19} style={styles.iconStyle} /> */}
                <Text style={{ fontWeight: 'bold', color: 'black' }}>{event.required_volunteers || 0}/</Text>
                <Text style={{ fontWeight: 'bold', color: 'black' }}>{event.joined_volunteers || 0}</Text>

              </View>
              <View style={{ width: '40%', height: 50, borderRadius: 20 }}>
                <TouchableOpacity style={[styles.button]}
                          onPress={() => {Eventjoin(),handleJoinEvent()          }}
                >
                  <Text style={styles.buttonText}>Join</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
    );
  };





  return (
    <View style={{ flex: 1 }}>
      <Header Text={orgeventtitle} />
      {/* <CustomButtonActive /> */}
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          height: '30%',
          width: '100%',
        }}>
        {/* <View style={{backgroundColor:'orange',}}></View> */}
        <Image
          source={require('../../../Assets/kids.jpg')}
          style={{ width: '90%', height: '70%'}}
        />
        {/* <Text
          style={{
            marginTop: 5,
            color: color.darkBlue,
            fontSize: 19,
            fontWeight: 'bold',
          }}>
          {global.eventtitle}
        </Text> */}
        {/* <CustomButtonActive /> */}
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
          navigation.navigate('orgEventdetails', { // Parameters object should be the second argument
            eventDescription: orgeventdescription,
          });
        }}
      >
        <Text style={{ fontWeight: 'bold', fontSize: 17, color: 'white' }}>
           Details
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
              source={require('../../../Assets/calendar-alt.png')}
              style={{ height: '55%', width: '10%', tintColor: color.darkBlue }}
            />
            <Text style={{ color: 'black', marginLeft: 5 }}>{orgeventdate}</Text>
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
              source={require('../../../Assets/calendar-alt.png')}
              style={{ height: '55%', width: '10%', tintColor: color.darkBlue }}
            />
            <Text style={{ color: 'black', marginLeft: 5 }}>{ orgeventenddate}</Text>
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
            source={require('../../../Assets/location2.png')}
            style={{
              height: '53%',
              width: '4%',
              tintColor: color.darkBlue,
              marginTop: 10,
              marginLeft: 40,
            }}
          />
          <Text style={{ marginTop: 10, marginLeft: 10, color: 'black' }}>
            {orgeventaddress}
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

        <TouchableOpacity
          onPress={() => {
            toggleModal();
          }}

          style={{
            alignItems: 'center', justifyContent: 'center',

            marginTop: '5%',
            marginLeft: '35%', marginRight: 14, width: "30%", height: 50, backgroundColor: '#1d224f', borderRadius: 10, flexDirection: 'row'

          }}>

          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
            Sign Up
          </Text>


        </TouchableOpacity>

          {/*pickerrole */}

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
     
    



          {/*eventjoinbutton */}
        {/* <TouchableOpacity
          onPress={() => {
            // toggleModal();
            Eventjoin();
            handleJoinEvent();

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
                toggleModal(false);
                ToastAndroid.show("Your Request has been sent successfully", ToastAndroid.SHORT);
              }} style={{
                alignItems: 'center', justifyContent: 'center',width: "35%", height: 50, backgroundColor: '#1d224f', borderRadius: 10,}}>
 




              <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
                Done
              </Text>


            </TouchableOpacity>

            {/* <View style={{ marginBottom: '5%' }} /> */}
          </View>
        </Modal>


        
        <Modal
          transparent={true}
          isVisible={isModalVisible1}
      
        >
   <View
            style={{ backgroundColor: color.btnColor, height: '8%', width: '100%', borderTopRightRadius: 10, borderTopLeftRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10 }}
          >
            <Text
              style={{ color: 'white', fontWeight: 'bold', fontSize: 22 }}
            >
              Event Slotes
            </Text>
            <TouchableOpacity
              onPress={() => toggleModal1(false)}
              style={{}}>
              <Entypo
                name="cross"
                size={24}
                color="white"
              />

            </TouchableOpacity>
          </View>

          <View
            style={{ backgroundColor: 'white', height: '68%',width:'100%',alignItems:'center',justifyContent:'center'  }}>
        
         

        <View style={{ backgroundColor:'white',width:'90%',borderWidth:2,borderRadius:5,marginTop:12 }}>
        {/* <Text style={{color:'black'}}>Select Role</Text> */}
        <Picker
          selectedValue={selectedRole}
          onValueChange={handleRoleSelection}
        >
          <Picker.Item label="Select Roles..." value={null} style={{ color: 'black' }} />
          {roles.map((role) => (
            <Picker.Item key={role.id} label={role.title} value={role.id} />
          ))}
        </Picker>
      </View>
           
          
      <FlatList
      data={roles1}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => renderEvent(item)}
    />

           

            {/* <View style={{ marginBottom: '5%' }} /> */}
          </View>
        </Modal>

      </View>

    </View>
  );
};

export default OrgActiveCardScreen;
const styles = StyleSheet.create({
  button: {
    
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
    color:'black',
    backgroundColor:'#1d224f'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
    card: {
      width:'91%',
      height: 120,
      flexDirection: 'row',
      backgroundColor: '#fff',
      borderRadius: 10,
     
      
      elevation: 4,
      marginLeft:17,
      marginTop:10,
      

    },
  
    contentIcon: {
      justifyContent: 'flex-end',
      alignSelf: 'flex-end',
    },
    imgStyle: {
      borderBottomLeftRadius: 10,
      borderTopLeftRadius: 10,
      height: '95%',
      width:'100%'
    },
    contentStyle: {
      width: '100%',
      flexWrap: 'wrap',
      fontSize: 13,
      lineHeight: 17,
    },
    contentImg: {
      width: '35%',
      // justifyContent:'flex-start',
      backgroundColor:'#1d224f',
      borderRadius:10,
      alignContent:'center',
      // alignItems:'center',
      justifyContent:'center'
      // alignSelf:'center'

    },
    contentContainer: {
      width: '64%',
      marginLeft: '3%',
    },
    textheading: {
      color: '#272071',
      fontSize: 17,
      fontWeight: 'bold',
    },
    userStyle: {
      color: color.btnColor,
    },
    iconCont: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: -5,
    },
    iconText: {
      fontSize: 12,
      paddingLeft: 5,
      color: color.default,
    },
    iconStyle: {
      color: color.btnColor,
    },
    floatingButton: {
        position: 'absolute',
        bottom: 9,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        elevation: 8,
      },
      gradientBackground: {
        flex: 1,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
      },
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
  // phoneContent: {
  //   flexDirection: 'row',
  //   marginTop: 5,
  
  //   width:'80%'
  // },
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
 
  // container: {
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   flex: 1,
  // },
  // inputContainer: {
  //   width: '80%',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   flexDirection: 'row',
    
    
    
  // },
  inputContent: {
    width: '49%',
  
  },

  backgroundImg: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  // phoneContainer: {
  //   marginTop: 7,
  // },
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
    modalHeader: {
    backgroundColor: '#1d224f',
    height:height * 0.08,
    width: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  modalTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 22,
  },
  modalBody: {
    backgroundColor: 'white',
    height: height * 0.65,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: '5%',
  },
  inputField: {
    width: '80%',
    height: 40,
    backgroundColor: 'lightgrey',
    borderRadius: 5,
    marginBottom: 10,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 10,
  },
  phoneContent: {
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  phoneContainer: {
    flex: 1,
    height: 40,
  },
  phoneNumberInput: {
    flex: 2,
    height: 40,
    backgroundColor: 'lightgrey',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginLeft: 10,
  },
  doneButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '35%',
    height: 50,
    backgroundColor: '#1d224f',
    borderRadius: 10,
    marginTop: 20,
  },
  doneButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
});