import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ImageBackground,
    ScrollView,
} from 'react-native';
import moment from 'moment';
import color from '../../../Assets/colors/colors';
import { useNavigation } from '@react-navigation/native';
import VolunteerInfoHeader from '../../../Component/VolunteerInfoHeader';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Ionicons1 from 'react-native-vector-icons/Ionicons';
import Ionicons2 from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import normalize from 'react-native-normalize';
const Volboteventdetails = ({ route }) => {
    const { title, image, email, address, phoneNo, startDate, endDate, start_time, end_time, user_in_time, user_out_time, poc_name, description, events_status } = route.params;

    const [isModalVisible, setModalVisible] = useState(false);
    const [isModalVisible1, setModalVisible1] = useState(false);
    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);

    useEffect(() => {
        console.log('Details:', title, image, email, address, phoneNo, startDate, endDate, events_status);
    }, [title, image, email, address, phoneNo, startDate, endDate, events_status]);

   const renderActionButton = () => {
    const today = moment().startOf('day');
    const eventStartDate = moment(startDate, 'YYYY-MM-DD');
    const eventEndDate = moment(endDate, 'YYYY-MM-DD');

    console.log('Events Status:', events_status);
    console.log('Today:', today.format('YYYY-MM-DD'));
    console.log('Start Date:', eventStartDate.isValid() ? eventStartDate.format('YYYY-MM-DD') : 'Invalid Date');
    console.log('End Date:', eventEndDate.isValid() ? eventEndDate.format('YYYY-MM-DD') : 'Invalid Date');

    if (!eventStartDate.isValid() || !eventEndDate.isValid()) {
        return (
            <View style={styles.buttonContainer}>
                <Text style={styles.errorText}>Invalid start or end date.</Text>
            </View>
        );
    }

    if (events_status === "1") {
        if (eventEndDate.isBefore(today)) {
            return (
                <View style={styles.buttonContainer}>
                  <TouchableOpacity style={styles.loginBtn} onPress={() => {}}>
                        <Text style={styles.loginText}>Get Direction</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.loginBtn} onPress={() => {
                      setModalVisible(true)
                    }}>
                        <Text style={styles.loginText}>Certificate Request</Text>
                    </TouchableOpacity>
                </View>
            );
        } else if (eventStartDate.isAfter(today)) {
            return (

                <View style={styles.buttonContainer}>
                  <TouchableOpacity style={styles.loginBtn} onPress={() => {}}>
                        <Text style={styles.loginText}>Get Direction</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cancelBtn} onPress={() => {
                      setModalVisible1(true)
                    }}>
                        <Text style={styles.loginText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            );
        } else if (today.isBetween(eventStartDate, eventEndDate, 'day', '[]')) {
            return (
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.loginBtn} onPress={() => {}}>
                        <Text style={styles.loginText}>Get Direction</Text>
                    </TouchableOpacity>
                </View>
            );
        }
    } else if (events_status === "0") {
        return (
            <View style={styles.buttonContainer}>
                <Text style={styles.cancelledText}>This event has been cancelled.</Text>
            </View>
        );
    }
    return null;
};
    const navigation = useNavigation();
    return (
      <ScrollView style={{flex: 1}}>
        <VolunteerInfoHeader Text={title} />
        <View style={{ alignItems: 'center'}}>
          <View
          style={{width:'100%', alignItems:'center', justifyContent:'center'}}
          >
          <ImageBackground
           source={{ uri: `https://fisdemoprojects.com/volmanNew/public/Backend/images/${image}` }}
          //  resizeMode="stretch"
            style={{width: '100%', height: 150, borderRadius: 20,borderWidth:1,borderColor:"white", marginTop:5, }}
          >
              <View
            style={{
              alignItems:'flex-end',
              width:'100%',
              height:'100%',
              // backgroundColor:color.purple,
              justifyContent:'space-between',
              // flexDirection:'column'

              // justifyContent:'space-between'
              // flexDirection: 'column',
              // bottom:30,
              // left:100,
              // position: 'absolute',
              // top: '45%',
              // left: '48%',
            }}>
            <Ionicons2 name="person" size={18} color={color.white} />
            <Text
              style={{
                color: color.white,
                fontSize: 16,
                fontWeight: 'bold',
                // marginLeft: 8,
                // textAlign:'right'
              }}>
              Duration :2 hours
            </Text>
          </View>
          </ImageBackground>
          </View>
        
        
          <Text style={{fontSize: 18, fontWeight: 'bold', textAlign:'center', color:color.btnColor, marginBottom:10}}>{poc_name}</Text>
          <Text style={{fontSize: 18, fontWeight: 'bold', textAlign:'center', color:color.darkGreen}}>Contact Organizer</Text>
          {/* <Text style={{fontSize: 18, fontWeight: 'bold', textAlign:'center', color:color.darkGreen}}>{startDate}</Text>
          <Text style={{fontSize: 18, fontWeight: 'bold', textAlign:'center', color:color.darkGreen}}>{endDate}</Text> */}
          <View style={{
            alignItems:'center', width:'90%', height:50, backgroundColor:color.purple, flexDirection:'row',
            
            justifyContent:'space-between', paddingHorizontal:20
          }}>
            <Text style={{fontSize:18, fontWeight:'bold', color:color.white}}>{title} Details</Text>
            <TouchableOpacity onPress={()=>{
              navigation.navigate('VolonclickEveDetails', { title: title, 
                description: description, 
            });}}>
            <Ionicons1 name='arrow-forward' size={30} color={color.white}/>
            </TouchableOpacity>
          </View>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 10,
              flexDirection: 'row',
              width: '80%',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <MaterialCommunityIcons
                name="email"
                size={25}
                color={color.linTopClr}
              />
              <Text style={{color: '#1d224f', marginLeft: 4}}>
              {email ? email : 'Email not available'}
              </Text>
            </View>
            {/* <View
              style={{
                flexDirection: 'row',
  
                alignItems: 'center',
              }}>
              <MaterialCommunityIcons
                name="gender-male"
                size={30}
                color={color.linTopClr}
              />
              <Text style={{color: '#1d224f', marginLeft: 4}}>Male</Text>
            </View> */}
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            
              marginTop: 5,
              width: '80%',
             
            }}>
            <Ionicons name="location-sharp" size={25} color={color.linTopClr} />
            <Text style={{color: '#1d224f', marginLeft: 4}}>
              {address ? address : 'Address not available' }
            </Text>
          </View>

          <View
            style={{
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 5,
              flexDirection: 'row',
              width: '80%',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <MaterialCommunityIcons
                name="phone"
                size={25}
                color={color.linTopClr}
              />
              <Text style={{color: '#1d224f', marginLeft: 4}}>{phoneNo ? phoneNo : 'Phone number not available'}</Text>
            </View>
            {/* <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <MaterialCommunityIcons
                name="calendar-text"
                size={30}
                color={color.linTopClr}
              />
              <Text style={{color: '#1d224f', marginLeft: 4}}>25</Text>
            </View> */}
          </View>
        </View>
        <View style={{marginLeft: 40, marginTop: 5,flexDirection:'row',justifyContent:'space-between'}}>
          {/* <Text style={{color: '#1d224f', fontSize: 18,}}>
            Organization Joining Date
          </Text> */}
          <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight:15
              }}>
              <MaterialCommunityIcons
                name="calendar-text"
                size={25}
                color={color.linTopClr}
              />
              <Text style={{color: '#1d224f', marginLeft: 4}}>{startDate ? startDate : 'Start Date not available'}</Text>
            </View>
          {/* <View style={{flexDirection: 'row'}}>
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 20,
                marginLeft: 10,
                marginRight: 14,
                width: '40%',
                height: 50,
                backgroundColor: '#1d224f',
                borderRadius: 10,
                flexDirection: 'row',
                opacity: 0.8,
              }}>
              <Text style={{fontSize: 20, fontWeight: 'bold', color: 'white'}}>
                Packing
              </Text>
            </View>
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 20,
                marginLeft: 10,
                marginRight: 14,
                width: '40%',
                height: 50,
                backgroundColor: '#1d224f',
                borderRadius: 10,
                flexDirection: 'row',
                opacity: 0.8,
              }}>
              <Text style={{fontSize: 20, fontWeight: 'bold', color: 'white'}}>
                Driving
              </Text>
            </View>
          </View> */}
        </View>



        <View style={{marginLeft: 40, marginTop: 18,flexDirection:'row'}}>
         
          <View style={{ marginTop: 18,flexDirection:'row', alignItems:'center'}}>
          <Text style={{color: '#1d224f', fontSize: 20,}}>
            Start{'\n'}Time
          </Text>
          <Text style={{color: '#1d224f', marginLeft: 4,fontSize:18}}>:{start_time ? start_time : 'Start Time not avaible'}</Text>

          </View>
         
          <View style={{
    height: '100%', // Full height of the parent container
    width: 1,       // Thickness of the line
    backgroundColor: '#000', // Color of the line
    marginHorizontal: 20,    // Space between text and line
  }} />
            
          <View style={{ marginTop: 18,flexDirection:'row', alignItems:'center'}}>
          <Text style={{color: '#1d224f', fontSize: 20,}}>
            End{'\n'}Time
          </Text>
          <Text style={{color: '#1d224f', marginLeft: 4,fontSize:18}}>:{end_time ? end_time : 'End Time not available'}</Text>

          </View>
            
            
            </View>
            <View style={{marginLeft: 40, marginTop: 18,flexDirection:'row'}}>
         
         <View style={{ marginTop: 18,flexDirection:'row', alignItems:'center'}}>
         <Text style={{color: '#1d224f', fontSize: 20,}}>
           CheckIn
         </Text>
         <Text style={{color: '#1d224f', marginLeft: 4,fontSize:14}}>:{user_in_time ? user_in_time : 'ChecIn Time not avaible'}</Text>

         </View>
        
         <View style={{
   height: '100%', // Full height of the parent container
   width: 1,       // Thickness of the line
   backgroundColor: '#000', // Color of the line
   marginHorizontal: 20,    // Space between text and line
 }} />
           
         <View style={{ marginTop: 18,flexDirection:'row', alignItems:'center'}}>
         <Text style={{color: '#1d224f', fontSize: 20,}}>
           Checkout
         </Text>
         <Text style={{color: '#1d224f', marginLeft: 4,fontSize:14}}>:{user_out_time ? user_out_time : 'CheckOut Time not available'}</Text>

         </View>
           
           
           </View>
           {/* <View> */}
            {renderActionButton()}
           {/* </View> */}
           {/* <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.loginBtn}
              onPress={() => {
                // Login();
              }}>
              <Text style={styles.loginText}>Get Direction</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => {
                // Login();
              }}>
              <Text style={styles.loginText}>Cancel</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.loginBtn}
              onPress={() => {
                // Login();
              }}>
              <Text style={styles.loginText}>Certificate request</Text>
            </TouchableOpacity>
          </View> */}
        {/* <View
          style={{
            backgroundColor: '#b3c8cd',
            height: 90,
            marginTop: 20,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text style={{color: '#1d224f', fontSize: 20}}>
            Organization Joining Date
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <MaterialCommunityIcons
              name="calendar-text"
              size={30}
              color={color.linTopClr}
            />
            <Text style={{color: '#1d224f', fontSize: 15}}>25-03-2023</Text>
          </View>
        </View> */}
        <View style={{justifyContent: 'center', alignItems: 'center',flexDirection:'row'}}>
          {/* <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 20,
              width: '40%',
              height: 55,
              backgroundColor: '#1d224f',
              borderRadius: 10,
            }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('VolunteerManagment')
              }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: 'white',
                }}>
                Accept
              </Text>
            </TouchableOpacity>
          </View> */}
  {/* <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 20,
              width: '40%',
              height: 55,
              backgroundColor: 'red',
              borderRadius: 10,
              marginLeft:12
            }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('VolunteerManagment')
              }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: 'white',
                }}>
                Reject
              </Text>
            </TouchableOpacity>
          </View> */}
  
          <Modal
            transparent={true}
            isVisible={isModalVisible}
            style={styles.modalContainer}>
            <View
              style={{backgroundColor: 'white', height: '34%', borderRadius: 10}}>
              <View
                style={{
                  width:'100%',
                  height:'20%',
                  backgroundColor:color.linTopClr,
                  alignItems:'flex-end',
                  borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
                }}>
                  <View style={{margin:10}}>
                <Entypo name='cross' size={25} color={color.white} onPress={() => {
                  setModalVisible(false);
                }}/>
                </View>
              </View>
  
            
              <View
                style={{
                  // flexDirection: 'row',
                  marginTop: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {/* <View style={styles.from}>
                  <TouchableOpacity
                    onPress={() => setOpen(true)}
                    style={styles.datePickerButton}>
                    <MaterialCommunityIcons
                      name="calendar-range-outline"
                      size={24}
                      color="#333"
                    />
                    <Text style={styles.selectedDateText}>
                      {date.toISOString().split('T')[0]}
                    </Text>
                  </TouchableOpacity>
  
                  <DatePicker
                    modal
                    open={open}
                    date={date}
                    onConfirm={date => {
                      setOpen(false);
                      setDate(date);
                    }}
                    onCancel={() => {
                      setOpen(false);
                    }}
                  />
                </View> */}
                {/* <View style={styles.container}>
                  <TouchableOpacity
                    onPress={() => setOpen(true)}
                    style={styles.datePickerButton}>
                    <MaterialCommunityIcons
                      name="calendar-range-outline"
                      size={24}
                      color="#333"
                    />
                    <Text style={styles.selectedDateText}>
                      {date.toISOString().split('T')[0]}
                    </Text>
                  </TouchableOpacity>
                  <DatePicker
                    modal
                    open={open}
                    date={date}
                    onConfirm={date => {
                      setOpen(false);
                      setDate(date);
                    }}
                    onCancel={() => {
                      setOpen(false);
                    }}
                  />
                </View> */}
                <Text style={{color:color.darkBlue, textAlign:'center'}}>Your request for certificate has {'\n'} been sent successfully</Text>
                <Text style={{fontSize:22, color:color.darkBlue, fontWeight:'bold', marginVertical:20}}>Thank You for your submission</Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                 <TouchableOpacity style={styles.loginBtn} onPress={() => {
                  setModalVisible(false);
                 }}>
                        <Text style={styles.loginText}>Close</Text>
                    </TouchableOpacity>
              </View>
              <View style={{marginBottom: '5%'}} />
            </View>
          </Modal>
          <Modal
            transparent={true}
            isVisible={isModalVisible1}
            style={styles.modalContainer}>
            <View
              style={{backgroundColor: 'white', height: '34%', borderRadius: 10}}>
              <View
                style={{
                  width:'100%',
                  height:'30%',
                  backgroundColor:color.linTopClr,
                  flexDirection:'row',
                  justifyContent:'space-between',
                  alignItems:'center',
                  borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
                }}>
                  <View></View>
                  <Text style={{fontSize:20, fontWeight:'bold', color:color.white}}>{title}</Text>
                  <View style={{margin:10}}>
                <Entypo name='cross' size={25} color={color.white} onPress={() => {
                  setModalVisible1(false);
                }}/>
                </View>
              </View>
  
            
              <View
                style={{
                  // flexDirection: 'row',
                  marginTop: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
               
                
                <Text style={{color:color.darkBlue, textAlign:'center', fontSize:20}}>Are you sure you want to cancel {'\n'} {title} planned event</Text>
                {/* <Text style={{fontSize:22, color:color.darkBlue, fontWeight:'bold', marginVertical:20}}>Thank You for your submission</Text> */}
              </View>
              <View style={{}}>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection:'row',
                  paddingHorizontal:20,
                  marginVertical:15
                }}>
                 <TouchableOpacity style={styles.cancelBtn} onPress={() => {
                  setModalVisible1(false);
                 }}>
                        <Text style={styles.loginText}>Yes, I am sure</Text>
                    </TouchableOpacity>
              
              
                 <TouchableOpacity style={styles.loginBtn} onPress={() => {
                  setModalVisible1(false);
                 }}>
                        <Text style={styles.loginText}>Cancel</Text>
                    </TouchableOpacity>
              </View>
              </View>
              <View style={{marginBottom: '5%'}} />
            </View>
          </Modal>
  
  
  {/* 
          <Text
            style={{
              marginTop: 20,
              fontSize: 30,
              fontWeight: 'bold',
              color: '#2e6875',
            }}>
            Activity
          </Text> */}
        </View>
        {/* <View style={{height: 20}}></View>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.container}>
            <View style={styles.headerRow}>
              <Text style={styles.columnHeader}>Event Name</Text>
              <Text style={styles.columnHeader}>Event Date</Text>
              <Text style={styles.columnHeader}>Location</Text>
              <Text style={styles.columnHeader}>Hours</Text>
              <Text style={styles.columnHeader}>Role</Text>
              <Text style={styles.columnHeader}>Joining Time</Text>
              <Text style={styles.columnHeader}>Leaving Time</Text>
            </View>
            <FlatList
              data={data}
              keyExtractor={(item, index) => index.toString()}
              // horizontal
              //showsHorizontalScrollIndicator={false}
              renderItem={({item, index}) => (
                <View
                  style={[
                    styles.dataRow,
                    {backgroundColor: index % 2 == 0 ? '#efeeee' : '#cdcdd7'},
                  ]}>
                  <Text style={styles.dataCell}>{item.Event_Name}</Text>
                  <Text style={styles.dataCell}>{item.Event_Date}</Text>
                  <Text style={styles.dataCell}>{item.Location}</Text>
                  <Text style={styles.dataCell}>{item.Hours}</Text>
                  <Text style={styles.dataCell}>{item.Role}</Text>
                  <Text style={styles.dataCell}>{item.Joining_time}</Text>
                  <Text style={styles.dataCell}>{item.Leaving_time}</Text>
                </View>
              )}
            />
          </View>
        </ScrollView> */}
        {/* <View style={styles.container}>
          <View style={styles.headerRow}>
            <Text style={styles.columnHeader}>Event Name</Text>
            <Text style={styles.columnHeader}>Event Date</Text>
            <Text style={styles.columnHeader}>Location</Text>
            <Text style={styles.columnHeader}>Hours</Text>
            <Text style={styles.columnHeader}>Role</Text>
            <Text style={styles.columnHeader}>Joining Time</Text>
            <Text style={styles.columnHeader}>Leavinig Time</Text>
  
  
          </View>
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            horizontal
          //   showsHorizontalScrollIndicator={true}
            renderItem={({item, index}) => (
              <View
                style={[
                  styles.dataRow,
                  {backgroundColor: index % 2 == 0 ? '#efeeee' : '#cdcdd7'},
                ]}>
                <Text style={styles.dataCell}>{item.Event_Name}</Text>
                <Text style={styles.dataCell}>{item.Event_Date}</Text>
                <Text style={styles.dataCell}>{item.Location}</Text>
                <Text style={styles.dataCell}>{item.Hours}</Text>
                <Text style={styles.dataCell}>{item.Role}</Text>
                <Text style={styles.dataCell}>{item.Joining_time}</Text>
                <Text style={styles.dataCell}>{item.Leaving_time}</Text>
  
  
              </View>
            )}
          />
        </View> */}
      </ScrollView>
    );
  };
  
  export default Volboteventdetails;
  
  const styles = StyleSheet.create({
    loginBtn: {
      paddingHorizontal: 20,
      backgroundColor: color.purple,
      paddingVertical: 15,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 6,
      width: '50%',
      marginVertical:5,
      marginHorizontal:5
    },
    cancelBtn: {
      paddingHorizontal: 20,
      backgroundColor: color.red,
      paddingVertical: 15,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 6,
      width: '50%',
      
    },
    buttonContainer: {
      // width: '90%',
      justifyContent:'center',
      alignItems: 'center',
      marginTop: 20,
    },
    linearGradient: {
      height: '100%',
      width: 18,
      borderTopLeftRadius: 10,
      borderBottomLeftRadius: 10,
    },
    plancard: {
      justifyContent: 'space-between',
      backgroundColor: 'white',
      flexDirection: 'row',
      height: 60,
      width: '85%',
  
      alignItems: 'center',
  
      marginTop: 20,
      borderRadius: 10,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    container: {
      padding: 18,
      backgroundColor: 'white',
      borderRadius: 20,
      marginLeft: 10,
      marginRight: 10,
      margintop: 20,
    },
    headerRow: {
      flexDirection: 'row',
      backgroundColor: '#060B49',
      paddingVertical: 5,
      paddingHorizontal: 10,
      padding: 10,
      height: 60,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
  
      width: '100%',
    },
    columnHeader: {
      flex: 1,
      backgroundColor: '#060B49',
      color: 'white',
      padding: 10,
      fontSize: 13,
    },
    dataRow: {
      flexDirection: 'row',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: 'white',
      // backgroundColor: 'lightblue',
    },
    dataCell: {
      flex: 1,
      // backgroundColor: 'lightblue',
  
      height: 50,
      padding: 10,
  
      color: '#2c2c58',
    },
  
    from: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      backgroundColor: '#efeeee',
    },
    datePickerButton: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
      borderWidth: 1,
      borderRadius: 5,
      borderColor: '#333',
    },
    linearGradientStyle: {
      borderBottomLeftRadius: 30,
      borderBottomRightRadius: 30,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: normalize(65),
      elevation: 0,
      paddingHorizontal: 12,
      zIndex: -60,
    },
    linearGradientStyle2: {
      alignItems: 'center',
      elevation: 0,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: 6,
      justifyContent: 'center',
    },
    selectedDateText: {
      marginLeft: 10,
    },
    loginText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: color.white,
    },
    DateInnerContainer: {
      flexDirection: 'row',
      height: 50,
      width: '48%',
      borderRadius: 8,
      marginTop: 8,
      backgroundColor: color.white,
      alignItems: 'center',
    },
  });
  