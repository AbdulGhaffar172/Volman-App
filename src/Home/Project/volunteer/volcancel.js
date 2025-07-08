import { StyleSheet, TouchableOpacity, Text, View, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useIsFocused } from '@react-navigation/native';
import EventCard from '../../../Component/Volenter/Eventcard';
import EventHeaderwithsearch from '../../../Component/EventHeaderWithSearch';
import color from '../../../Assets/colors/colors';

const VolCancel = () => {
    const navigation = useNavigation();
    const isFocused = useIsFocused();

    const [allEvents, setAllEvents] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [renderKey, setRenderKey] = useState(0);

    const getCancelEvents = () => {
        const myHeaders = new Headers();
        myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
        const requestOptions = {
            method: 'GET',
            headers: myHeaders,
            redirect: 'follow',
        };

        console.log("Global User Id before fetch: ", global.userid);

        fetch(`https://fisdemoprojects.com/volmanNew/api/volunteer_cancel_events.php?user_id=${global.userid}`, requestOptions)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const contentType = response.headers.get("content-type");
                if (!contentType || !contentType.includes("application/json")) {
                    return response.text().then(text => {
                        console.error("Non-JSON response:", text);
                        throw new Error("Invalid response format from server.");
                    });
                }
                return response.json();
            })
            .then(data => {
                console.log("API Response:", data);
                if (data && data.cogetrecords_voluntunt && Object.keys(data.cogetrecords_voluntunt).length > 0) {
                    const eventArray = Object.values(data.cogetrecords_voluntunt);
                    setAllEvents(eventArray);
                    console.log("All Events Set:", eventArray);
                    setFilteredData(eventArray);
                    console.log("Filtered Data Set:", eventArray);
                    setRenderKey(prevKey => prevKey + 1);
                } else {
                    setAllEvents([]);
                    setFilteredData([]);
                    console.log("No events found. State cleared.");
                    setRenderKey(prevKey => prevKey + 1);
                }
            })
            .catch(error => {
                console.error("Fetch Error:", error);
                console.log("Detailed Error: ", error);
                setAllEvents([]);
                setFilteredData([]);
                setRenderKey(prevKey => prevKey + 1);
            });
    };

    useEffect(() => {
        if (isFocused) {
            getCancelEvents();
        }
    }, [isFocused]);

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

    const Item = ({ item }) => {
        console.log("Item being rendered:", item);
        return (
            <View style={styles.cardCont}>
                <EventCard
                    title={item?.title}
                    location={item.address}
                    time={item.start_time}
                    date={item.event_date}
                    status="Cancelled"
                    statusColor="red"
                    participantCount={item.total_volunteers}
                    image={item.image}
                />
            </View>
        );
    };

    return (
        <View>
            <EventHeaderwithsearch
                iconName="keyboard-backspace"
                onPress={() => navigation.goBack()}
                onPressnotification={() => navigation.navigate('notification')}
                onSearch={handleSearch}
                onFilter={handleFilter}
            />

            {console.log("Filtered Data Length:", filteredData?.length, " Filtered Data: ", filteredData)}
            {filteredData?.length === 0 ? (
                <View style={{ alignSelf: 'center', marginTop: '50%' }}>
                    <Text>NO EVENTS FOUND</Text>
                </View>
            ) : (
                <FlatList
                    key={renderKey.toString()}
                    data={filteredData}
                    renderItem={({ item }) => (
                        <TouchableOpacity>
                            <Item item={item} />
                        </TouchableOpacity>
                    )}
                    keyExtractor={(item, index) => index.toString()}
                />
            )}
        </View>
    );
};

export default VolCancel;

const styles = StyleSheet.create({
    cardCont: {
        // marginLeft: 30,
        backgroundColor: color.bodyColor,
    },
    container: {
        paddingHorizontal: 8,
    },
});