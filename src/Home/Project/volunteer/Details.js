
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  TextInput
} from 'react-native';
import React, { useState } from 'react';
import color from '../../../Assets/colors/colors';
import { useNavigation } from '@react-navigation/native';
// import LinearGradient from 'react-native-linear-gradient';
import Header from '../../../Component/Header';
import LinearGradient from 'react-native-linear-gradient';
import VolunteerInfoHeader from '../../../Component/VolunteerInfoHeader';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import normalize from 'react-native-normalize';
// import { TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

 const EventCard = ({ event }) => {
    return (
      <>

      <View style={styles.card}>
        
        <View style={styles.header}>
          <Text style={styles.title}>
            {event.title || 'Health & Social'}
            
          </Text>
          <Text style={styles.date}>
            {/* {event.event_date || '02-11-2023'}
             */}
              {/* {formatEventDate(event.event_date) || '02-Nov-2023'} */}
          </Text>
        </View>
  
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>
            {event.designation || 'Driver'}

          </Text>
          <Text style={styles.infoText}>
            {/* {event.hours || 0} hr
             */}
             hr 2
          </Text>
        </View>
  
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>
            {event.start_time || '11:00 AM'}
            {/* Check In : 12:00PM */}
          </Text>
          <Text style={styles.infoText}>
            {event.end_time || '01:00 PM'}
            {/* Check Out : 12:00PM */}
          </Text>
        </View>
      </View>
      </>
    );
  };

const Voldetails = () => {
  console.log(global.volmuser, 'UserId');
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  
  const handleSearch = text => {
    setSearchText(text);
    onSearch(text); 
  };

  const data = [
    {
      Event_Name: 'Health & Social',
      Event_Date: '29-03-2023',
      Location: 'Rawalpindi',
      Hours: '4',
      Role: 'Packager',
      Joining_time: '11:00AM',
      Leaving_time: '3:00PM',
    },
    {
      Event_Name: 'Community Cleanup',
      Event_Date: '15-04-2023',
      Location: 'City Center Park',
      Hours: '3',
      Role: 'Team Leader',
      Joining_time: '9:30 AM',
      Leaving_time: '12:30 PM',
    },
    {
      Event_Name: 'Educational Workshop',
      Event_Date: '05-05-2023',
      Location: 'Local School',
      Hours: '2',
      Role: 'Facilitator',
      Joining_time: '2:00 PM',
      Leaving_time: '4:00 PM',
    },
    {
      Event_Name: 'Food Drive',
      Event_Date: '22-06-2023',
      Location: 'Community Center',
      Hours: '5',
      Role: 'Food Distributor',
      Joining_time: '10:00 AM',
      Leaving_time: '3:00 PM',
    },
  ];
  const events = [
    { id: "1", title: "Showbaz Awan", designation: "Driver" },
    { id: "2", title: "Noman Ali",  designation: "Pack Master" },
    { id: "3", title: "Malik Umar", designation: "Pack Master"}
  ];
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1 }}>

      <VolunteerInfoHeader Text={'Zeeshan'} />

      <VolunteerInfoHeader Text={global.volname} />

      <View style={{ alignItems: 'center' }}>
        <View
          style={{ width: '100%'   ,position: 'relative',
            alignItems: 'center',}}
        >
          <Image
           source={{ uri: `https://fisdemoprojects.com/volmanNew/public/Backend/images/${global.volmimage}` }}
           // resizeMode="stretch"
            style={{width: '95%', height: 150, borderRadius: 20,borderWidth:1,borderColor:"white", marginTop: 20}}
          />
          {/* <Image
            source={require("../../../Assets/soup.png")}
            // resizeMode="stretch"
            style={{  width: '95%',
              height: 200,
             marginTop: 20 }}
          /> */}
        </View>
        {/* <View
          style={{
            flexDirection: 'row',
            position: 'absolute',
            top: '45%',
            left: '20%',
          }}>
            <Text style={{fontSize: 18, color: }}>Ali</Text>
            <Image source={require('')} />
          </View> */}

        <View
          style={{
            flexDirection: 'row',
            position: 'absolute',
            top: '45%',
            left: '48%',
          }}>
          {/* <AntDesign name="clockcircle" size={18} color={color.white} /> */}
          {/* <Text
              style={{
                color: color.white,
                fontSize: 16,
                fontWeight: 'bold',
                marginLeft: 8,
              }}>
              Duration :2 hours
            </Text> */}
        </View>

        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 20,
            flexDirection: 'row',
            width: '90%',
          }}>
            <View style={{  position: 'absolute',
    top: -60, 
    left: 20, 
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'white',
    // overflow: 'hidden',
            
              }}
             >
                          {/* <Text style={{fontSize: 18, }}>Ali</Text> */}
                          {/* <Image source={require('')} /> */}
                          <Image source={require('../../../Assets/volunteer.jpeg')}  style={{ width: 80,
    height: 80,
    borderRadius: 40,}}/>
           
        </View>
             <View style={{ flexDirection: 'row',
            position: 'absolute',
            top: '-20%',
            left: '70%',
              }}
             >
                          
                          
            <AntDesign  name='clockcircle' size={25} color={color.darkBlue}/>
            <Text style={{fontSize: 16, fontWeight:'600', color: color.darkBlue  }}> {global.volmhours}</Text>
        </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 30,

            }}>
              <View style={{ flexDirection: 'row',
            position: 'absolute',
            
            left: '170%',
              }}
             >
            <FontAwesome  name='male' size={25} color={color.darkBlue}/>
            <Text style={{fontSize: 16,  color: color.darkBlue  }}> Male </Text>
        </View>
            <MaterialCommunityIcons
              name="email"
              size={30}
              color={color.linTopClr} 
            />
            {/* <Text style={{color: '#1d224f', marginLeft: 4}}>
                {global.volmgemail}
              </Text> */}
            <Text style={{ color: '#1d224f', marginLeft: 4,   }}>{global.volmgemail}</Text>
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

            marginTop: 10,
            width: '90%',

          }}>
          <Ionicons name="location-sharp" size={30} color={color.linTopClr} />
          <Text style={{ color: '#1d224f', marginLeft: 4 }}>
            {global.volmcity}

          </Text>
        </View>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 10,
            flexDirection: 'row',
            width: '90%',
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <MaterialCommunityIcons
              name="phone"
              size={30}
              color={color.linTopClr}
            />
            <Text style={{ color: '#1d224f', marginLeft: 4 }}>
            {global.volmgphone}
            </Text>
          </View>
        </View>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 10,
            flexDirection: 'row',
            width: '90%',
          }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: color.darkBlue }}>
    Organization Joining Date
</Text>
          <View
            style={{
              flexDirection: 'row',
            //   justifyContent: 'space-between',
             alignItems: 'center',
            }}>
                
            <MaterialCommunityIcons
              name="calendar-text"
              size={30}
              color={color.linTopClr}
            />
            <Text style={{ color: '#1d224f', marginLeft: 4 }}>{global.volmtime}</Text>
          </View>
        </View>

      </View>
      <View style={{  alignItems: 'center' , marginTop: 30,}}>
      <TouchableOpacity onPress={() => navigation.navigate('volunteerDetails', { userId: global.volmuser, username:global.volname })}>
    <View style={{ alignItems: 'center', backgroundColor: color.darkBlue, padding: 20, borderRadius: 10 , }}>
      <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Set Volunteer Activity</Text>
    </View>
  </TouchableOpacity>
</View>

      <View style={{ marginLeft: 40, marginTop: 18, flexDirection: 'row', justifyContent: 'space-between' }}>
        {/* <Text style={{color: '#1d224f', fontSize: 18,}}>
            Organization Joining Date
          </Text> */}
        {/* <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight:15
              }}>
              <MaterialCommunityIcons
                name="calendar-text"
                size={30}
                color={color.linTopClr}
              />
              <Text style={{color: '#1d224f', marginLeft: 4}}>{global.orgsidestartdate}</Text>
            </View> */}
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



      {/* <View style={{ marginLeft: 40, marginTop: -20, flexDirection: 'row' }}>

        <View style={{ marginTop: 18, flexDirection: 'row', }}>
          <Text style={{ color: '#1d224f', fontSize: 18, fontWeight:'600' }}>
            Start {'\n'}Time 
          </Text>
          <Text style={{ color: 'grey', marginLeft: 4, fontSize: 18, marginTop: 10, fontWeight:'600'}}>: {global.orgsideendtime}</Text>

        </View>

        <View style={{
          marginVertical: 10,
          height: '80%', // Full height of the parent container
          width: 1,       // Thickness of the line
          backgroundColor: '#000', // Color of the line
          marginHorizontal: 20,    // Space between text and line
        }} />

        <View style={{ marginLeft: 12, marginTop: 18, flexDirection: 'row' }}>
          <Text style={{ color: '#1d224f', fontSize: 18, fontWeight:'600' }}>
            End{'\n'}Time
          </Text>
          <Text style={{ color: 'grey', marginLeft: 4, fontSize: 18, fontWeight:'600', marginTop: 10, }}>: {global.orgsideendtime}</Text>

        </View>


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
      <View style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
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
            style={{ backgroundColor: 'white', height: '34%', borderRadius: 10 }}>
            <View
              style={{
                marginTop: 20,
                marginLeft: 5,
              }}>
              <Text
                style={{
                  color: color.purple,
                  fontSize: 22,
                  fontWeight: 'bold',

                  marginLeft: 15,
                }}>
                Date Range:
              </Text>
            </View>


            <View
              style={{
                flexDirection: 'row',
                marginTop: 20,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View style={styles.from}>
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
              </View>
              <View style={styles.container}>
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
              </View>
            </View>
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.loginBtn}
                  onPress={() => {
                    toggleModal(false);
                    navigation.navigate('GenerateCertificate');
                  }}>
                  <Text style={styles.loginText}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={{ marginBottom: '5%' }} />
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
        {/* <View style={{ alignItems: 'center', justifyContent: 'center',  marginVertical: 10, }}>
          <Text style={{ fontSize: 25, fontWeight: '600', color: color.darkBlue }}>Signed_up Volunteers</Text>
        </View>
         <View style={{justifyContent: 'center', marginHorizontal: '2%'}}>
        <View style={styles.searchContainer}>
                    <Icon
                      name="search"
                      style={styles.notIcon}
                      size={30}
                      color={color.gray}
                    />
                    <TextInput
                      style={{color: 'black', width: '75%'}}
                      placeholder={'Search Event here...     '}
                      placeholderTextColor="black"
                      value={searchText}
                      onChangeText={handleSearch}
                    />
                    <TouchableOpacity onPress={toggleModal}>
                      <LinearGradient
                        colors={['#2E6875', '#1C1C4C']}
                        style={styles.linearGradientStyle2}>
                        <FontAwesome5
                          name="sliders-h"
                          style={styles.notIcon}
                          size={25}
                          color={color.white}
                        />
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                  </View>
                  <ScrollView style={{height: '30%'}}>
                  <FlatList
        data={events}
        keyExtractor={(item) => item.id} 
        renderItem={({ item }) => <EventCard event={item} />}
      />
                  </ScrollView> */}
                  
                  
    </View>
  );
};

export default Voldetails;

const styles = StyleSheet.create({
  loginBtn: {
    paddingHorizontal: 20,
    backgroundColor: color.purple,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    width: '50%',
  },
  buttonContainer: {
    width: '80%',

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
    flexDirection: 'row',
    justifyContent: 'center',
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
    fontSize: 20,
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

  notIcon: {
    marginLeft: 1,
  },

  linearGradientStyle2: {
    alignItems: 'center',
    elevation: 0,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    justifyContent: 'center',
  },
  
  searchContainer: {
    flexDirection: 'row',
    height:  45,
    width: '100%',
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 5,
  },
  card: {
    height: 123, // Adjust height to your preference
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 10,
    marginVertical: 10,
    elevation: 10,
    alignSelf: 'center',
    
  },
  header: {
    height: 40,
    
    backgroundColor: '#1C1A4B',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  title: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  date: {
    color: 'white',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: 15,
  },
  infoText: {
    color: 'black',
    fontSize: 14,
  },
});
