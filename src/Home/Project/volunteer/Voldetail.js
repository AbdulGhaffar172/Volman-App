import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import color from '../../../Assets/colors/colors';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import VolunteerInfoHeader from '../../../Component/VolunteerInfoHeader';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import normalize from 'react-native-normalize';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const EventCard = ({ event }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{event.event_title || 'Health & Social'}</Text>
        <Text style={styles.date}>{event.event_date || 'N/A'}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>{event.designation || 'N/A'}</Text>
        <Text style={styles.infoText}>{event.working_hours || 'N/A'} hr</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>Check In: {event.user_in_time || 'N/A'}</Text>
        <Text style={styles.infoText}>Check Out: {event.user_out_time || 'N/A'}</Text>
      </View>
    </View>
  );
};

const Voldetails = () => {
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const [events, setEvents] = useState([]);
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    fetchEventDetails();
  }, []);

  const fetchEventDetails = async () => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('user_id', global.orgsideid);
  
      const response = await fetch(
        'https://fisdemoprojects.com/volmanNew/api/each_event_detail.php',
        {
          method: 'POST',
          body: formData,
        }
      );
  
      if (!response.ok) {
        console.error('API Error: HTTP status', response.status);
        setEvents([]);
        setIsLoading(false);
        return;
      }
  
      const data = await response.json();
  
      console.log('details', data);
  
      if (data && data.users && data.users[''] && data.users[''].events) {
        setEvents(data.users[''].events); // Access the events array here
      } else {
        setEvents([]);
      }
    } catch (error) {
      console.error('Error fetching event details:', error);
      setEvents([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (text) => {
    setSearchText(text);
    if (text.trim() === '') {
      setEvents(events);
    } else {
      const filtered = events.filter((event) =>
        event.event_title.toLowerCase().includes(text.toLowerCase())
      );
      setEvents(filtered);
    }
  };

  // if (isLoading) {
  //   return (
  //     <View style={styles.fullScreenLoading}>
  //       <ActivityIndicator size="large" color={color.btnColor} />
  //     </View>
  //   );
  // }

  return (
    <View style={{ flex: 1 }}>
      <VolunteerInfoHeader Text={global.ordsidetitle} />
      <View style={{ alignItems: 'center' }}>
        <View style={{ width: '100%', marginLeft: 15 }}>
          <View style={{ marginTop: 50 }}>
          <Image
               source={global.orgsideimage
                ? { uri: `https://fisdemoprojects.com/volmanNew/public/Backend/images/${global.orgsideimage}` } 
                : require('../../../Assets/Final.png')
            }
              style={{
                width: '95%',
                height: 160,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: 'white',
                marginTop: 20,
              }}
            />
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            position: 'absolute',
            top: '20%',
            left: '75%',
          }}>
          <FontAwesome5 name="user-check" size={24} color={color.white} />
          <Text
            style={{
              color: color.white,
              fontSize: 16,
              fontWeight: 'bold',
              marginLeft: 8,
            }}>
            10/10
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            position: 'absolute',
            top: '49%',
            left: '60%',
          }}>
          <Text
            style={{
              color: color.white,
              fontSize: 16,
              fontWeight: 'bold',
              marginLeft: 8,
            }}>
            Duration :2 hours
          </Text>
        </View>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 20,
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
              size={30}
              color={color.linTopClr}
            />
            <Text style={{ color: '#1d224f', marginLeft: 4 }}>
              {global.orgsideemail}
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 10,
            width: '80%',
          }}>
          <Ionicons name="location-sharp" size={30} color={color.linTopClr} />
          <Text style={{ color: '#1d224f', marginLeft: 4 }}>
            {global.orgsidecite}
          </Text>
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
              name="phone"
              size={30}
              color={color.linTopClr}
            />
            <Text style={{ color: '#1d224f', marginLeft: 4 }}>
              {global.orgsidephone}
            </Text>
          </View>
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
              name="calendar-text"
              size={30}
              color={color.linTopClr}
            />
            <Text style={{ color: '#1d224f', marginLeft: 4 }}>{global.orgsidestartdate}</Text>
          </View>
        </View>
      </View>
      <View style={{ marginLeft: 40, marginTop: 18, flexDirection: 'row', justifyContent: 'space-between' }}>
      </View>
      <View style={{ marginLeft: 40, marginTop: -20, flexDirection: 'row' }}>
        <View style={{ marginTop: 18, flexDirection: 'row' }}>
          <Text style={{ color: '#1d224f', fontSize: 18, fontWeight: '600' }}>
            Start {'\n'}Time
          </Text>
          <Text style={{ color: 'grey', marginLeft: 4, fontSize: 18, marginTop: 10, fontWeight: '600' }}>: {global.orgsidestattime}</Text>
        </View>
        <View
          style={{
            marginVertical: 10,
            height: '80%',
            width: 1,
            backgroundColor: '#000',
            marginHorizontal: 20,
          }} />
        <View style={{ marginLeft: 12, marginTop: 18, flexDirection: 'row' }}>
          <Text style={{ color: '#1d224f', fontSize: 18, fontWeight: '600' }}>
            End{'\n'}Time
          </Text>
          <Text style={{ color: 'grey', marginLeft: 4, fontSize: 18, fontWeight: '600', marginTop: 10 }}>: {global.orgsideendtime}</Text>
        </View>
      </View>
      <View style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
      </View>
      <View style={{ alignItems: 'center', justifyContent: 'center', marginVertical: 10 }}>
        <Text style={{ fontSize: 25, fontWeight: '600', color: color.darkBlue }}>Signed_up Volunteers</Text>
      </View>
      <View style={{ justifyContent: 'center', marginHorizontal: '2%', marginTop: -10 }}>
        <View style={styles.searchContainer}>
          <Icon
            name="search"
            style={styles.notIcon}
            size={30}
            color={color.gray}
          />
          <TextInput
            style={{ color: 'black', width: '75%' }}
            placeholder={'Search Event here...     '}
            placeholderTextColor="black"
            value={searchText}
            onChangeText={handleSearch}
          />
          <TouchableOpacity>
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
      <ScrollView style={{ height: '30%' }}>
        <FlatList
          data={events}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <EventCard event={item} />}
        />
      </ScrollView>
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
