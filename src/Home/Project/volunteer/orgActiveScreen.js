import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, Text, Alert } from 'react-native';
import CustomActiveCard from '../../../Component/customActiveCard';
import { useNavigation } from '@react-navigation/native';

const OrgActiveScreen = () => {
    const navigation = useNavigation();
    const orgid = global.selectedOrgId;

    const [completedEvents, setCompletedEvents] = useState([]);
    const [ongoingEvents, setOngoingEvents] = useState([]);
    const [plannedEvents, setPlannedEvents] = useState([]);
    const [cancelledEvents, setCancelledEvents] = useState([]);
    const [error, setError] = useState('');

    const allEvents = [
        ...(Array.isArray(ongoingEvents) ? ongoingEvents : []),
        ...(Array.isArray(plannedEvents) ? plannedEvents : []),
        ...(Array.isArray(completedEvents) ? completedEvents : []),
        ...(Array.isArray(cancelledEvents) ? cancelledEvents : []),
    ];

    const fetchData = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Cookie", "PHPSESSID=4gvgmd11actjaqnip3sah1u965");

        const requestOptions = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow",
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
            console.log("org_events-details:", result);
            // console.log('org Title', result.org_details[0].title);
            // Convert event objects to arrays
            const completedEventsArray = Object.values(result.data.completed?.events || {});
            const cancelledEventsArray = Object.values(result.data.canceled?.events || {});
            const plannedEventsArray = Object.values(result.data.upcoming?.events || {});
            const ongoingEventsArray = result.data.active?.events ? Object.values(result.data.active.events) : [];

            setCompletedEvents(completedEventsArray);
            setOngoingEvents(ongoingEventsArray);
            setPlannedEvents(plannedEventsArray);
            setCancelledEvents(cancelledEventsArray);
        } catch (error) {
            console.error("Fetch error:", error);
            setError(error.message);
            Alert.alert("Error", error.message);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const renderItem = ({ item }) => {
        console.log('Event Title:', item.title); 
        <TouchableOpacity
            onPress={() => {
                navigation.navigate('OrgActiveCardScreen', {
                    orgeventtitle: item.title,
                    orgeventdate: item.event_date,
                    orgeventenddate: item.event_end_date,
                    orgeventaddress: item.address,
                    orgeventdescription: item.description,
                    orgeventid: item.id,
                });
            }}
        >
            <CustomActiveCard
                name={item.title}
                description={item.short_description}
                date={item.event_date}
                address={item.address}
            />
        </TouchableOpacity>
    }

    return (
        <View style={{ flex: 1 }}>
            {allEvents.length === 0 ? (
                <Text>No events available for this organization.</Text>
            ) : (
                <FlatList
                    data={allEvents}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id.toString()}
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

export default OrgActiveScreen;