import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  TextInput,
  FlatList,
  Modal,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import VolunteerInfoHeader from '../../../Component/VolunteerInfoHeader';
import color from '../../../Assets/colors/colors';
import DatePicker from 'react-native-date-picker';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const EventCard = ({ event }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{event.event_title || 'Event Title'}</Text>
        <Text style={{color:'white'}}>
          Date: {event.event_date || 'N/A'}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>
          {event.working_hours || 'Working Hours'}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>
          Check In: {event.user_in_time || 'N/A'}
        </Text>
        <Text style={styles.infoText}>
          Check Out: {event.user_out_time || 'N/A'}
        </Text>
      </View>
      <View style={styles.infoRow}>
       
      </View>
    </View>
  );
};

const Voldetails = ({ route }) => {
  const { userId, username } = route.params;
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');
  const [events, setEvents] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('User ID:', userId);
    fetchEventDetails();
  }, [userId]);

  const fetchEventDetails = async () => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('user_id', userId); // Replace 'user_id' with the correct key if needed
  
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
        return; // Exit the function if there's an error
      }
  
      const data = await response.json();
  
      console.log('API Response:', data);
  
      if (data && data.users && data.users[''] && data.users[''].events) {
        setEvents(data.users[''].events);
      } else {
        setEvents([]);
        if (data === null) {
          console.log('Api returned null');
        }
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

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={color.btnColor} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <VolunteerInfoHeader Text={username} />

      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchContainer}>
          <Icon name="search1" style={styles.notIcon} size={30} color={'grey'} />
          <TextInput
            style={styles.searchInput}
            placeholder={'Search Event here...'}
            placeholderTextColor={'black'}
            value={searchText}
            onChangeText={handleSearch}
          />
          <TouchableOpacity>
            <LinearGradient
              colors={['#2E6875', '#1C1C4C']}
              style={styles.linearGradientStyle2}
            >
              <FontAwesome5 name="sliders-h" style={styles.notIcon} size={25} color={'white'} />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Event List */}
      <FlatList
        data={events}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <EventCard event={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default Voldetails;

const styles = StyleSheet.create({
  searchWrapper: {
    marginTop: 70,
    justifyContent: 'center',
    marginHorizontal: '2%',
    marginBottom: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    height: 45,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 5,
  },
  searchInput: {
    width: '75%',
  },
  linearGradientStyle2: {
    alignItems: 'center',
    elevation: 0,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    justifyContent: 'center',
  },
  notIcon: {
    marginLeft: 1,
  },
  card: {
    height: 123,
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
  modalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    color: color.purple,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  dateContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#333',
  },
  selectedDateText: {
    marginLeft: 10,
  },
  loginBtn: {
    backgroundColor: color.purple,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    width: '50%',
    alignSelf: 'center',
  },
  loginText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: color.white,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    backgroundColor: 'white',
    width: '90%',
    padding: 20,
    borderRadius: 10,
    elevation: 10, // Adds shadow for better visibility
    alignItems: 'center',
  },
});
