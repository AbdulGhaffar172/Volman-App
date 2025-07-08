import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useIsFocused } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import EventCard from '../../../Component/Volenter/Eventcard';
import EventHeaderwithsearch from '../../../Component/EventHeaderWithSearch';
import color from '../../../Assets/colors/colors';

const VolUpcoming = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const [allEvents, setAllEvents] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);

  const getPlanedEvents = () => {
    const myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o'); // Use the cookie
    const formdata = new FormData();
    formdata.append('user_id', global.userid); // Use POST with formdata
    const requestOptions = {
      method: 'POST', // Use POST method
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };

    fetch(
      'https://fisdemoprojects.com/volmanNew/api/volunteer_upcoming_events.php',
      requestOptions
    )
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
        if (data && data.getrecords_volunt && Object.keys(data.getrecords_volunt).length > 0) {
          const eventArray = Object.values(data.getrecords_volunt);
          setAllEvents(eventArray);
          setFilteredData(eventArray);
          setErrorMsg(null);
        } else {
          setAllEvents([]);
          setFilteredData([]);
          setErrorMsg("No upcoming events found.");
        }
      })
      .catch(error => {
        console.error("Fetch Error:", error);
        setErrorMsg("Failed to load events. Please check your network connection or try again later.");
        setAllEvents([]);
        setFilteredData([]);
      });
  };

  useEffect(() => {
    if (isFocused) {
      getPlanedEvents();
    }
  }, [isFocused]);

  const handleSearch = (searchText) => {
    if (!searchText) {
      setFilteredData(allEvents);
      return;
    }
    const filtered = allEvents.filter(item =>
      item.title.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredData(filtered);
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
        return eventStatus === 1 ? 'Planned' : 'Unknown';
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
  };

  const Item = ({ item }) => (
    <View style={styles.cardCont}>
      <EventCard
        title={item?.title || "No Title"}
        location={item?.address || "No Address"}
        time={item?.start_time || "No Time"}
        date={item?.event_date || "No Date"}
        status="Planned"
        statusColor="blue"
        participantCount={item?.total_volunteers || 0}
        image={item?.image}
      />
    </View>
  );

  return (
    <View>
      <EventHeaderwithsearch
        iconName="keyboard-backspace"
        onPress={() => navigation.goBack()}
        onPressnotification={() => navigation.navigate('notification')}
        onSearch={handleSearch}
        onFilter={handleFilter}
      />

      {errorMsg && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      )}

      {filteredData.length === 0 ? (
        <View style={styles.noEventsContainer}>
          <Text>NO EVENTS FOUND</Text>
        </View>
      ) : (
        <FlatList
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

export default VolUpcoming;

const styles = StyleSheet.create({
  cardCont: {
    alignItems: 'center',
    backgroundColor: color.bodyColor,
  },
  noEventsContainer: {
    alignSelf: 'center',
    marginTop: '50%',
  },
  errorContainer: {
    backgroundColor: '#ffe0e0',
    padding: 10,
    margin: 10,
    borderRadius: 5,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
  },
});