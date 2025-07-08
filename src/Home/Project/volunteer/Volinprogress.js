import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useIsFocused } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import EventCard from '../../../Component/Volenter/Eventcard';
import EventHeaderwithsearch from '../../../Component/EventHeaderWithSearch';
import color from '../../../Assets/colors/colors';

const VolInprogress = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const [allEvents, setAllEvents] = useState([]);
  const [filteredData, setFilteredData] = useState([]); 
  const [errorMsg, setErrorMsg] = useState(null);

  const getProgressEvents = () => {
    const requestOptions = { method: 'GET' };
    const apiUrl = `https://fisdemoprojects.com/volmanNew/api/volunteer_active_events.php?user_id=${global.userid}`;

    fetch(apiUrl, requestOptions)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log("API Response:", data);
            if (data && data.data && typeof data.data === 'object' && Object.keys(data.data).length > 0) {
                // Transform the object into an array
                const eventsArray = Object.values(data.data);
                setAllEvents(eventsArray);
                setFilteredData(eventsArray);
                setErrorMsg(null);
                console.log("Events loaded:", eventsArray);
            } else {
                setAllEvents([]);
                setFilteredData([]);
                setErrorMsg("No events found.");
                console.log("No events found in API response.");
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
      getProgressEvents();
    }
  }, [isFocused]);

  // **Search Function**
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

  // **Filter Function**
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
        if (isNaN(eventStartDate) || isNaN(eventEndDate)) return 'Unknown';
        return eventStatus === 1 ? 'Active' : 'Unknown';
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
            title={item?.title }
            location={item?.address }
            time={item?.start_time }
            date={item?.event_date }
            status={'Active' } // Correct status display
            statusColor={'orange'} // Correct status color
            participantCount={item?.total_volunteers }
            image={item?.image}
        />
    </View>
);

  return (
    <View style={{flex:1}}>
      <EventHeaderwithsearch
        iconName="keyboard-backspace"
        onPress={() => navigation.goBack()}
        onPressnotification={() => navigation.navigate('notification')}
        onSearch={handleSearch}  // Pass search function
        onFilter={handleFilter}  // Pass filter function
      />

      {errorMsg && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      )}

      {filteredData.length === 0 ? (
        <View style={styles.noEventsContainer}>
          <Text style={{color:'black'}}>NO EVENTS FOUND</Text>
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

export default VolInprogress;

const styles = StyleSheet.create({
  cardCont: {
    alignItems: 'center',
    backgroundColor: color.bodyColor,
  },
  noEventsContainer: {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    // alignSelf: 'center',
    // marginTop: '50%',
    backgroundColor: color.bodyColor,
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
