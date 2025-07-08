import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, Text, Alert } from 'react-native';
import CustomActiveCard from '../../../Component/customActiveCard';
import { useNavigation } from '@react-navigation/native';

const Joinedeventscreen = () => {
    const navigation = useNavigation();
    const orgid = global.joinedOrgId; // Ensure this is set correctly
    const [completedEvents, setCompletedEvents] = useState([]);
    const [ongoingEvents, setOngoingEvents] = useState([]);
    const [pastEvents, setPlannedEvents] = useState([]);
    const [cancelled, setCancelled] = useState([]);
    const [apiData, setApiData] = useState([]);
    const [error, setError] = useState('');

    const allEvents = [
        ...(Array.isArray(ongoingEvents) ? ongoingEvents : []),
        ...(Array.isArray(pastEvents) ? pastEvents : []),
        ...(Array.isArray(completedEvents) ? completedEvents : []),
        ...(Array.isArray(cancelled) ? cancelled : []),
    ];

    const fetchData = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Cookie", "PHPSESSID=4gvgmd11actjaqnip3sah1u965");

        const requestOptions = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow"
        };

        try {
            const response = await fetch(
                `https://fisdemoprojects.com/volmanNew/api/all_org_events.php?org_id=${orgid}`,
                requestOptions
            );

            if (!response.ok) {
                throw new Error("Network response was not ok");
            }

            const result = await response.json();
            console.log("join org_events-details:", result);

            // Convert event objects to arrays
            const completedEventsArray = Object.values(result.data.completed.events || {});
            const cancelledEventsArray = Object.values(result.data.canceled.events || {});

            setCompletedEvents(completedEventsArray);
            setOngoingEvents(result.data.active.events || []);
            setPlannedEvents(result.data.upcoming.events ? Object.values(result.data.upcoming.events) : []);
            setCancelled(cancelledEventsArray);
        } catch (error) {
            console.error("Fetch error:", error);
            setError(error.message);
            Alert.alert("Error", error.message);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const renderItem = ({ item }) => (
        <TouchableOpacity
            onPress={() => {
                global.joineventtitle = item.title;
                global.joineventdate = item.event_date;
                global.joineventenddate = item.event_end_date;
                global.joineventaddress = item.address;
                global.joineventdescription = item.description;
                global.eventid = item.id;

                console.log(global.joineventtitle, 'global.joineventtitle');
                navigation.navigate('joineventCardScreen');
            }}>
            <CustomActiveCard 
                name={item.title} 
                description={item.short_description} 
                date={item.event_date} 
                address={item.address} 
            />
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1 }}>
            {allEvents.length === 0 ? (
                <Text>No events available for this organization.</Text>
            ) : (
                <FlatList
                    data={allEvents}
                    renderItem={renderItem}
                    keyExtractor={item => item.id.toString()} // Ensure id is a string
                    contentContainerStyle={{
                        paddingHorizontal: 16,
                        marginTop: 8,
                        marginBottom: 8,
                    }} 
                />
            )}
        </View>
    );
};

export default Joinedeventscreen;