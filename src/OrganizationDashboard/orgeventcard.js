import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import color from '../Assets/colors/colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import moment from 'moment/moment';
import EventHeaderwithsearch from '../Component/EventHeaderWithSearch';
import PlusButton from './PlusButton';

const Orgeventcard = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const heading = route.params?.heading;

    const [completedEvents, setCompletedEvents] = useState([]);
    const [ongoingEvents, setOngoingEvents] = useState([]);
    const [pastEvents, setplannedEvents] = useState([]);
    const [cancelled, setcancelled] = useState([]);
    const [titleFilter, setTitleFilter] = useState('');
    const [filteredData, setFilteredData] = useState([]);

    const allEvents = useMemo(() => {
        return [
            ...(ongoingEvents ?? []),
            ...(pastEvents ?? []),
            ...(completedEvents ?? []),
            ...(cancelled ?? []),
        ];
    }, [ongoingEvents, pastEvents, completedEvents, cancelled]);

    console.log(global.userid, 'global.user_id');

    const fetchEventData = useCallback(async () => {
        const myHeaders = new Headers();
        myHeaders.append("Cookie", "PHPSESSID=9q02866jmos8ot2r509fhne7bc");

        const requestOptions = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow",
        };

        try {
            const response = await fetch(
                `https://fisdemoprojects.com/volmanNew/api/org-events-all.php?user_id=${global.userid}`,
                requestOptions
            );
            const result = await response.json();
            console.log("API Response:", result);

            if (result && result.data) {
                // Convert event objects to arrays
                const completedEventsArray = Object.values(result.data.completed.events || {});
                const ongoingEventsArray = Object.values(result.data.active.events || {});
                const plannedEventsArray = Object.values(result.data.upcoming.events || {});
                const cancelledEventsArray = Object.values(result.data.canceled.events || {});

                setCompletedEvents(completedEventsArray);
                setOngoingEvents(ongoingEventsArray);
                setplannedEvents(plannedEventsArray);
                setcancelled(cancelledEventsArray);

                console.log("Completed Events:", completedEventsArray);
                console.log("Upcoming Events:", plannedEventsArray);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }, []);

    useEffect(() => {
        fetchEventData();
    }, [fetchEventData]);

    useEffect(() => {
        if (heading) {
            switch (heading) {
                case 'Active':
                    setFilteredData(ongoingEvents);
                    break;
                case 'Planned':
                    setFilteredData(pastEvents);
                    break;
                case 'Completed':
                    setFilteredData(completedEvents);
                    break;
                case 'Cancelled':
                    setFilteredData(cancelled);
                    break;
                default:
                    setFilteredData(allEvents);
            }
        } else {
            setFilteredData(allEvents);
        }
    }, [heading, ongoingEvents, pastEvents, completedEvents, cancelled]);

    const getButtonStyleAndText = (event) => {
        const today = moment().startOf('day');
        const eventStartDate = moment(event.event_date, 'YYYY-MM-DD', true);
        const eventEndDate = moment(event.event_end_date, 'YYYY-MM-DD', true);
        const eventStatus = parseInt(event.events_status, 10);

        if (!eventStartDate.isValid() || !eventEndDate.isValid()) {
            return { backgroundColor: 'grey', text: 'Invalid Dates' };
        }

        if (eventStatus === 1) {
            if (today.isBetween(eventStartDate, eventEndDate, 'day', '[]')) {
                return { backgroundColor: 'orange', text: 'Active' };
            } else if (today.isAfter(eventEndDate, 'day')) {
                return { backgroundColor: 'green', text: 'Completed' };
            } else if (today.isBefore(eventStartDate, 'day')) {
                return { backgroundColor: 'blue', text: 'Planned' };
            }
        } else if (eventStatus === 0) {
            return { backgroundColor: 'red', text: 'Cancelled' };
        }

        return { backgroundColor: 'grey', text: 'Unknown' };
    };

    const handleSearch = (searchText) => {
        if (!searchText) {
            setFilteredData(allEvents);
            return;
        }
        const filtered = allEvents.filter((item) =>
            item.title.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredData(filtered);
    };

    const handleFilter = ({ searchText, selectedOption, startDate, endDate }) => {
        const lowerCaseSearchText = searchText?.toLowerCase();
        const lowerCaseSelectedOption = selectedOption?.toLowerCase();
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        const filtered = allEvents.filter((item) => {
            const eventStartDate = new Date(item.event_date);
            const eventEndDate = new Date(item.event_end_date);
            const eventStatus = parseInt(item.events_status, 10);

            const getStatusText = () => {
                const today = new Date();
                if (isNaN(eventStartDate) || isNaN(eventEndDate)) return 'Unknown';

                if (eventStatus === 0) {
                    if (today >= eventStartDate && today <= eventEndDate) return 'Active';
                    if (today > eventEndDate) return 'Completed';
                    if (today < eventStartDate) return 'Planned';
                } else if (eventStatus === 1) {
                    return 'Cancelled';
                }
                return 'Unknown';
            };

            const eventStatusText = getStatusText().toLowerCase();

            const matchesSearch = lowerCaseSearchText ? item.title.toLowerCase().includes(lowerCaseSearchText) : true;
            const matchesOption = lowerCaseSelectedOption ? eventStatusText === lowerCaseSelectedOption : true;
            const matchesDateRange = start && end ? (eventStartDate >= start && eventStartDate <= end) || (eventEndDate >= start && eventEndDate <= end) || (eventStartDate <= start && eventEndDate >= end) : true;

            return matchesSearch && matchesOption && matchesDateRange;
        });

        console.log('Filtered Data:', filtered);
        setFilteredData(filtered);
    };


  const renderEvent = (event) => {
    const { backgroundColor, text } = getButtonStyleAndText(event);
    return (
      <ScrollView key={event.id}>
        <TouchableOpacity style={styles.card} onPress={() => { 
          global.ordsidetitle=event.title;
          global.orgsidehour=event.total_volunteers;
          global.orgsidecite=event.city;
          global.orgsidestattime=event.start_time;
          global.orgsideendtime=event.end_time;
          global.orgsideemail=event.email;
          global.orgsidephone=event.phone;
          global.orgsidestartdate=event.event_date;
          global.orgsideimage=event.image;
          global.orgsideid=event.user_id;
console.log('global.orgsidephone',global.orgsidephone)

          
          navigation.navigate('Voldetails'); }}>
          <View style={styles.contentImg}>
            <Image 
             source={event.image 
              ? { uri: `https://fisdemoprojects.com/volmanNew/public/Backend/images/${event.image}` } 
              : require('../Assets/Final.png')
          }
              style={{ width:'100%', height:'100%' }}
            />
          </View>
          <View style={styles.contentContainer}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.textheading}>{event.title}</Text>
              <View style={{ flexDirection: 'row' }}>
                <Icon name="person" size={20} style={styles.iconStyle} />
                <Text style={{ fontWeight: 'bold', color: 'black' }}>{event.total_volunteers || 0}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', paddingTop: 18, alignItems:'center', justifyContent:'space-between' }}>
              <View style={{flexDirection:'row', alignItems:'center'}}>
              <Icon name="location-on" size={20} style={styles.iconStyle} />
              <Text style={{ fontSize: 17, color: 'black' }}>{event.city || "Not available"}</Text>
              </View>
              <View style={{ flexDirection:'row',alignItems:'center' }}>
              <Icon name="watch-later" size={19} style={styles.iconStyle} />
              <Text style={styles.iconText}>{event.start_time}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: '5%', alignItems:'center' }}>
              <View style={styles.iconCont}>
                <Icon name="calendar-today" size={19} style={styles.iconStyle} />
                <Text style={styles.iconText}>{event.event_date}</Text>
              </View>
              <View style={{ width: '40%', height: 50, borderRadius: 20 }}>
                <TouchableOpacity style={[styles.button, { backgroundColor }]}>
                  <Text style={styles.buttonText}>{text}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
    );
  };
  


  return (
   
    <View style={{flex: 1}}>
  
   <EventHeaderwithsearch
        onPress={() => {
          navigation.openDrawer();
        }}
        onPressnotification={() => {
          navigation.navigate('notification');
        }}
   placeholder="Search by name...         "
  
   
   onSearch={handleSearch}
   onFilter={handleFilter}
      />
 
 <ScrollView style={{  }}>
   
  <View>
     
      <View
 style={{alignItems:'center',justifyContent:'center',}}
 >
 <FlatList
      data={filteredData}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => renderEvent(item)}
      ListEmptyComponent={<Text>No events found</Text>}
    />
 </View>
    </View>
   
  
</ScrollView>


{/* <TouchableOpacity style={styles.floatingButton} onPress={() => navigation.navigate('addevents')}>
      <LinearGradient colors={[color.linTopClr, color.linMidClr, color.linBotClr]} style={styles.gradientBackground}>
        <AntDesign name="plus" size={35} color="white" />
      </LinearGradient>
    </TouchableOpacity> */}
    <PlusButton />

  </View>

  );
};

const styles = StyleSheet.create({
  button: {
    width:80,
    height:25,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
    card: {
      width: '95%',
      height: 120,
      flexDirection: 'row',
      backgroundColor: '#fff',
      borderRadius: 10,
      paddingVertical: 5,
      paddingLeft: 1,
      paddingRight: 15,
      elevation: 4,
      marginLeft: 8,
      marginTop: 12,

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
      justifyContent:'flex-start'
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
        bottom: 10,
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
  });

export default Orgeventcard;
