import { StyleSheet, TouchableOpacity, Text, View, FlatList, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import color from '../../../Assets/colors/colors';
import { useIsFocused } from '@react-navigation/native';
import EventCard from '../../../Component/Volenter/Eventcard';
import EventHeaderwithsearch from '../../../Component/EventHeaderWithSearch';

const VolPast = () => {
  const navigation = useNavigation();
  const [allEvents, setAllEvents] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [renderKey, setRenderKey] = useState(0);
  const isFocused = useIsFocused();

  const getCompleteEvents = () => {
    const myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');

    const requestOptions = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };

    fetch(
      `https://fisdemoprojects.com/volmanNew/api/volunteer_complete_events.php?user_id=${global.userid}`,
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
        // setErrorMsg("No events found."); 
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
      getCompleteEvents();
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
            return eventStatus === 1 ? 'Completed' : 'Unknown';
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

  const Item = ({ item }) => (
    <View>
      <ScrollView style={styles.container}>
        <View style={styles.cardCont}>
          <EventCard
            title={item?.title}
            location={item.address}
            time={item.start_time}
            date={item.event_date}
            status="Complete"
            statusColor="green"
            participantCount={item.total_volunteers}
            img={item.image}
          />
        </View>
      </ScrollView>
    </View>
  );

  return (
    <View style={{flex:1}}>
      <EventHeaderwithsearch
        iconName="keyboard-backspace"
        onPress={() => navigation.goBack()}
        onPressnotification={() => navigation.navigate('notification')}
        onSearch={handleSearch}
        onFilter={handleFilter}
      />
      {filteredData.length === 0 ? (
        <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
          <Text style={{color:'black'}}>NO EVENTS FOUND</Text>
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

export default VolPast;

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: -25,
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
  cardCont: {
    // marginLeft: 30,
    backgroundColor: color.bodyColor,
  },
  container: {
    // paddingHorizontal: 5,
  },
});