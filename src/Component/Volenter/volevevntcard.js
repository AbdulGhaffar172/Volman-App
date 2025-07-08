import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon1 from 'react-native-vector-icons/FontAwesome5';
import Icon2 from 'react-native-vector-icons/Ionicons';
import color from '../../Assets/colors/colors';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import EventHeaderwithsearch from '../EventHeaderWithSearch';

const Voleventcard = () => {
    const navigation = useNavigation();
    const [completedEvents, setCompletedEvents] = useState([]);
    const [ongoingEvents, setOngoingEvents] = useState([]);
    const [pastEvents, setPastEvents] = useState([]);
    const [cancelled, setCancelled] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [plannedEvents, setplannedEvents] = useState([]);
    const [renderKey, setRenderKey] = useState(0);
    const allEvents = useMemo(() => {
        if (ongoingEvents.length > 0 || pastEvents.length > 0 || completedEvents.length > 0 || cancelled.length > 0 || plannedEvents.length > 0) {
            return [
                ...ongoingEvents,
                ...pastEvents,
                ...completedEvents,
                ...cancelled,
                ...plannedEvents,
            ];
        } else {
            return [];
        }
    }, [ongoingEvents, pastEvents, completedEvents, cancelled, plannedEvents]);

    useEffect(() => {
        const fetchEventData = async () => {
            try {
                const response = await fetch(`https://fisdemoprojects.com/volmanNew/api/combine_events.php?user_id=${global.userid}`);
                const result = await response.json();
                // console.log('result', result);

                if (result && result.data) {
                    setCompletedEvents(Object.values(result.data.completed.events));
                    setOngoingEvents(Object.values(result.data.active.events));
                    setplannedEvents(Object.values(result.data.upcoming.events));
                    setCancelled(Object.values(result.data.canceled.events));

                    console.log("completed_events:", result.data.completed.events);
                    console.log("ongoing_events:", result.data.active.events);
                    console.log("planned_events:", result.data.upcoming.events);
                    console.log("cancelled_events:", result.data.canceled.events);
                } else {
                    console.error("Invalid API Response");
                }
            } catch (error) {
                console.error("Error fetching events:", error);
            }
        };
        fetchEventData();
    }, []);

    useEffect(() => {
        console.log("All Events:", allEvents);
        setFilteredData(allEvents);
        console.log("Filtered Data:", filteredData);
    }, [allEvents]);

    const getButtonStyleAndText = (event) => {
        const today = moment().startOf('day');
        const eventStartDate = moment(event.event_date, 'YYYY-MM-DD');
        const eventEndDate = moment(event.event_end_date, 'YYYY-MM-DD');
        const eventStatus = parseInt(event.events_status, 10);
    
        console.log("Event:", event.title, "Status:", event.events_status , "Parsed Status:", eventStatus, "Start:", eventStartDate.format(), "End:", eventEndDate.format(), "Today:", today.format());
        console.log("Event Date Strings", event.event_date, event.event_end_date);
    
        // Validate the event dates
        if (!eventStartDate.isValid() || !eventEndDate.isValid()) {
            console.log("Invalid Dates");
            return { backgroundColor: 'grey', text: 'Invalid Dates' };
        }
    
        // Check the event status
        if (eventStatus === 1) {
           if (today.isAfter(eventEndDate)) {
                console.log("Completed");
                return { backgroundColor: 'green', text: 'Completed' };
            } else if (today.isBefore(eventStartDate)) {
                console.log("Planned");
                return { backgroundColor: 'blue', text: 'Planned' };
            }
        } else if (eventStatus === 0) {   if (today.isBetween(eventStartDate, eventEndDate, 'day', '[]')) {
            console.log("Active");
            return { backgroundColor: 'orange', text: 'Active' };
        } else // Cancelled
            console.log("Cancelled");
            return { backgroundColor: 'red', text: 'Cancelled' };
        } else { // Unknown status
            console.log("Unknown");
            return { backgroundColor: 'grey', text: 'Unknown' };
        }
    };

    const handleSearch = (searchText) => {
        if (!searchText) {
            setFilteredData(allEvents);
            setRenderKey(prevKey => prevKey + 1);
            return;
        }
        const filtered = allEvents.filter(item =>
            item.title.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredData(filtered);
        setRenderKey(prevKey => prevKey + 1);
    };

    const handleFilter = ({ searchText, selectedOption, startDate, endDate }) => {
        const lowerCaseSearchText = searchText?.toLowerCase();
        const lowerCaseSelectedOption = selectedOption?.toLowerCase();
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        const filtered = allEvents.filter(item => {
            const eventStartDate = new Date(item.event_date);
            const eventEndDate = new Date(item.event_end_date);
            const eventStatus = parseInt(item.events_status, 10);

            const getStatusText = () => {
                if (isNaN(eventStartDate) || isNaN(eventEndDate)) return 'Unknown';
                return eventStatus === 0 ? 'Cancelled' : 'Unknown';
            };

            const eventStatusText = getStatusText().toLowerCase();

            const matchesSearch = lowerCaseSearchText
                ? item.title.toLowerCase().includes(lowerCaseSearchText)
                : true;

            const matchesOption = lowerCaseSelectedOption
                ? eventStatusText === lowerCaseSelectedOption
                : true;

            const matchesDateRange =
                start && end
                    ? (eventStartDate >= start && eventStartDate <= end) ||
                        (eventEndDate >= start && eventEndDate <= end) ||
                        (eventStartDate <= start && eventEndDate >= end)
                    : true;

            return matchesSearch && matchesOption && matchesDateRange;
        });

        setFilteredData(filtered);
        setRenderKey(prevKey => prevKey + 1);
    };

    const renderEvent = useCallback(({ item: event }) => {
        console.log("Rendering event:", event);
        const { backgroundColor, text } = getButtonStyleAndText(event);
    
        const handlePress = () => {
            if (event.events_status === "0") { // Cancelled
                // Prevent navigation and show a message
                alert("This event has been cancelled. You cannot view the details.");
            } else {
                // Navigate to the event details
                navigation.navigate('Volboteventdetails', {
                    event: event,
                    title: event.title,
                    image: event.image,
                    email: event.email,
                    address: event.address,
                    phoneNo: event.phone,
                    startDate: event.event_date,
                    endDate: event.event_end_date,
                    start_time: event.start_time,
                    end_time: event.end_time,
                    user_in_time: event.user_in_time,
                    user_out_time: event.user_out_time,
                    poc_name: event.poc_name,
                    description: event.description,
                    events_status: event.events_status
                });
            }
        };
    
        return (
            <TouchableOpacity style={styles.card} onPress={handlePress}>
                <View style={styles.contentImg}>
                    <Image
                        source={event.image
                            ? { uri: `https://fisdemoprojects.com/volmanNew/public/Backend/images/${event.image}` }
                            : require('../../Assets/Final.png')}
                        style={styles.imgStyle}
                    />
                </View>
                <View style={styles.contentContainer}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={styles.textheading}>{event.title}</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <Icon name='person' size={20} style={styles.iconStyle} />
                            <Text style={{ fontWeight: 'bold', fontSize: 15, color: 'black' }}>{event.total_volunteers}</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icon name='location-on' size={18} style={styles.iconStyle} />
                            <Text style={styles.iconText}>{event.city || "Not available"}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icon name='watch-later' size={18} style={styles.iconStyle} />
                            <Text style={styles.iconText}>{event.start_time}</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icon1 name='calendar-alt' size={14} style={styles.iconStyle} />
                            <Text style={styles.iconText}>{event.event_date}</Text>
                        </View>
                        <TouchableOpacity style={[styles.button, { backgroundColor }]}>
                            <Text style={styles.buttonText}>{text}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }, [navigation]);

    return (
        <View style={{}}>
            <EventHeaderwithsearch placeholder="Search by name..." onSearch={handleSearch} onFilter={handleFilter} />
            <FlatList
                key={renderKey.toString()}
                data={filteredData}
                keyExtractor={(item, index) => item.id ? item.id.toString() : `index-${index}`}
                renderItem={renderEvent}
                ListEmptyComponent={
                <Text>No events found</Text>}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: 15,
        alignItems: 'center',
        marginTop: 10,
        padding: 7,
        paddingHorizontal:10
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize:12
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
    imgStyle: {
      borderBottomLeftRadius: 10,
      borderTopLeftRadius: 10,
      height: '95%',
      width: '100%'
    },
    contentImg: {
       width: '35%',
    justifyContent: 'flex-start'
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
    iconCont: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    iconText: {
      fontSize: 13,
      paddingLeft: 5,
      color: '#333',
    },
    iconStyle: {
      color: '#333',
    },
    statusContainer: {
      width: '40%',
      height: '70%',
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    statusText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize:8
    }
});

export default Voleventcard;