import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet ,ScrollView,TextInput,SafeAreaView} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import color from '../../Assets/colors/colors';
import Header from '../Header';
import normalize from 'react-native-normalize';
import VolunteerInfoHeader from '../VolunteerInfoHeader';
import HomeStacktopview from '../HomeStacktopview';
import EventHeaderwithsearch from '../EventHeaderWithSearch';
import { clearConfigCache } from 'prettier';
import EventHeaderwithsearchtwo from '../Eventheaderwithsearchtwo';
const Voltotalservinghour = () => {

  const EventCard = ({ event }) => {
    return (
      <>

      <View style={styles.card}>
        
        <View style={styles.header}>
          <Text style={styles.title}>
            {event.title || 'Health & Social'}
          </Text>
          <Text style={styles.date}>
            {/* {event.event_date || '02-11-2023'}
             */}
              {formatEventDate(event.event_date) || '02-Nov-2023'}
          </Text>
        </View>
  
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>
            {event.city || 'Rawalpindi'}
          </Text>
          <Text style={styles.infoText}>
            {event.hours || 0} hr
          </Text>
        </View>
  
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>
            {event.start_time || '11:00 AM'}
          </Text>
          <Text style={styles.infoText}>
            {event.end_time || '01:00 PM'}
          </Text>
        </View>
      </View>
      </>
    );
  };
  // Helper function to format the date
  const formatEventDate = (dateString) => {
    if (!dateString) return '02-Nov-2023'; // Default fallback date
  
    const date = new Date(dateString);
  
    if (isNaN(date.getTime())) return '02-Nov-2023'; // Handle invalid date
  
    const year = date.getFullYear();
    const month = date.toLocaleString('en-US', { month: 'short' }); // Get short month name
    const day = String(date.getDate()).padStart(2, '0'); // Ensure 2-digit day
  
    return `${year}-${month}-${day}`;
  };
  

    const [eventsData, setEventsData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDate, setSelectedDate] = useState('');

    useEffect(() => {
      const fetchEvents = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Cookie", "PHPSESSID=54fo41p2boc76ttblpq60filr8");
  
        const requestOptions = {
          method: "GET",
          headers: myHeaders,
          redirect: "follow",
        };
  
        try {
          const response = await fetch(
            `https://fisdemoprojects.com/volmanNew/api/event_volunteer_hours.php?user_id=${global.userid}`,
            requestOptions
          );
          const result = await response.json();
          console.log(result,'houresult');
          setEventsData(result.events || []);
          setFilteredData(result.events || []); // Set filtered data initially
        } catch (error) {
          console.error("Error fetching events:", error);
        }
      };
  
      fetchEvents();
    }, []);

     // Filter Logic
     useEffect(() => {
      let filtered = eventsData;
    
      // Filter by title or city
      if (searchTerm.trim()) {
        const lowercasedSearch = searchTerm.toLowerCase();
        filtered = filtered.filter(
          (event) =>
            (event.title && event.title.toLowerCase().includes(lowercasedSearch)) ||
            (event.city && event.city.toLowerCase().includes(lowercasedSearch))
        );
      }
    
      // Filter by event_date
      if (selectedDate) {
        filtered = filtered.filter((event) => event.event_date === selectedDate);
      }
    
      setFilteredData(filtered);
    }, [searchTerm, selectedDate, eventsData]);
    
  
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <EventHeaderwithsearchtwo
          onPress={() => {
            navigation.openDrawer();
          }}
          onPressnotification={() => {
            navigation.navigate('notification');
          }}
        />
    
        {/* Search Filters */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by Title or City"
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
          <Picker
            selectedValue={selectedDate}
            onValueChange={(value) => setSelectedDate(value)}
            style={styles.picker}
          >
            <Picker.Item label="Select Event Date" value="" />
            {Array.from(new Set(eventsData.map((event) => event.event_date))).map(
              (date, index) => (
                <Picker.Item key={index} label={date} value={date} />
              )
            )}
          </Picker>
        </View>
    
        {/* Event List */}
        <ScrollView contentContainerStyle={[styles.container, { flexGrow: 1 }]}>
          {filteredData.length > 0 ? (
            filteredData.map((event, index) => (
              <EventCard key={index} event={event} />
            ))
          ) : (
            <Text style={styles.noEventsText}>No events available</Text>
          )}
        </ScrollView>
      </SafeAreaView>
    );
    
  };
  
  const styles = StyleSheet.create({
    searchContainer: {
      padding: 10,
      backgroundColor: '#f8f9fa',
      borderBottomWidth: 1,
      borderColor: '#ddd',
      marginBottom: 10,
    },
    searchInput: {
      height: 40,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 5,
      marginBottom: 10,
      paddingHorizontal: 8,
      backgroundColor: 'white',
    },
    picker: {
      height: 50,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 5,
      backgroundColor: 'white',
    },
    container: {
      paddingHorizontal: 10,
      paddingBottom: 20,
      flexGrow: 1, // Ensure dynamic content doesn't break the layout
    },
    noEventsText: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: 18,
      color: 'gray',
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
  
  
  

//   const fetchVolunteerHours = async () => {
//     const myHeaders = new Headers();
//     myHeaders.append("Cookie", "PHPSESSID=54fo41p2boc76ttblpq60filr8");
  
//     const requestOptions = {
//       method: "GET",
//       headers: myHeaders,
//       redirect: "follow",
//     };
  
//     try {
//       const response = await fetch("https://fisdemoprojects.com/volmanNew/api/event_volunteer_hours.php", requestOptions);
      
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`);
//       }
  
//       const result = await response.json();
//       console.log("Volunteer hours:", result);
//       return result; // Return the result if needed elsewhere
//     } catch (error) {
//       console.error("Error fetching volunteer hours:", error);
//     }
//   };
  
//   // Usage
//   fetchVolunteerHours();
  
//   return (
  
//     <View>
//     <EventHeaderwithsearch
//         onPress={() => {
//           navigation.openDrawer();
//         }}
//         onPressnotification={() => {
//           navigation.navigate('notification');
//         }}
//       />
 
//     <View style={{alignItems:'center',justifyContent:'center',flexDirection:'row',marginTop:20}}>

//               <Icon name="watch-later" size={30} style={styles.iconStyle} />
//             <Text style={styles.iconText}>{global.hourcount} My Served Hours</Text>



            
//     {/* <View style={styles.card}>
//       <View style={styles.contentImg}>
//         <Image
//           style={styles.imgStyle}
//           source={require("../../Assets/Final.png")}
//         />
//       </View>
//       <View style={styles.contentContainer}>
//         <View
//           style={{flexDirection: 'row', justifyContent: 'space-between'}}>
//           <Text style={styles.textheading}>Ali</Text>
//           <View style={{flexDirection: 'row'}}>
//             <Icon name="person" size={20} style={styles.iconStyle} />
//             <Text style={{fontWeight: 'bold',color:'black'}}>10</Text>
//           </View>
//         </View>
//         <View style={{flexDirection: 'row', paddingTop: 18}}>
//           <Icon name="location-on" size={20} style={styles.iconStyle} />
//           <Text style={{fontSize: 17,color:'black'}}>Rawalpindi</Text>
//           <View
//           style={{width:22}}
//           ></View>
//             <Icon name="watch-later" size={19} style={styles.iconStyle} />
//             <Text style={styles.iconText}>just now</Text>
          

//         </View>

//         <Text style={styles.contentStyle}>{props.description}</Text>

//         <View
//           style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             width: '98%',
//             marginTop: '5%',
//           }}>
//           <View style={styles.iconCont}>
//             <Icon
//               name="calendar-today"
//               size={19}
//               style={styles.iconStyle}
//             />
//             <Text style={styles.iconText}>Today</Text>
//           </View>

//           <View
//           style={{width:'40%',height:'90%',backgroundColor:'orange',borderRadius:20,}}
//           >
//             <Text
//             style={{color:'white',alignItems:'center',marginLeft:'24%'}}
//             >
//                 Active
//             </Text>

//           </View>

         
//         </View>

//         <View style={styles.iconCont}>
//           <Icon name="location-on" size={17} style={styles.iconStyle} />
//           <Text style={styles.iconText}>{props.adress}</Text>
//         </View>
//       </View>
//     </View> */}
     
   



//   </View>

//   <View
//   style={{height:'35%',width:'90%',backgroundColor:'white',borderRadius:10,marginTop:15,elevation:10,marginLeft:"5%"}}
//   >
// <View
// style={{height:40,backgroundColor:'#1C1A4B',borderTopRightRadius:10,borderTopLeftRadius:10,
// flexDirection:'row',justifyContent:'space-between',alignItems:'center'

// }}
// >
//     <Text
//     style={{color:'white',fontSize:20,fontWeight:'bold',marginLeft:10}}
//     >
// Health & Social
//     </Text>

//     <Text
//     style={{marginRight:10}}
//     >
//         02-11-2023
//     </Text>

// </View>

// <View
// style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:15}}
// >
// <Text
//     style={{color:'black',fontSize:20,marginLeft:10}}
//     >
// Rawalpindi
//     </Text>

//     <Text
//     style={{marginRight:10,color:'black'}}
//     >
//         hr 5
//     </Text>

  
// </View>

// <View
// style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:15}}
// >
//     <Text
//     style={{color:'black',fontSize:20,marginLeft:10}}
//     >
// 11:00 AM
//     </Text>

//     <Text
//     style={{marginRight:10,color:'black'}}
//     >
//         01:00 PM
//     </Text>
//     </View>
//   </View>
//   </View>

//   );


// const styles = StyleSheet.create({
//     card: {
//       width:'90%',
//       height: 120,
//       flexDirection: 'row',
//       backgroundColor: '#fff',
//       borderRadius: 10,
//       paddingVertical: 5,
//       paddingLeft: 1,
//       paddingRight: 15,
//       elevation: 4,
//       marginLeft:2,
//       marginTop:10
//     },
  
//     contentIcon: {
//       justifyContent: 'flex-end',
//       alignSelf: 'flex-end',
//     },
//     imgStyle: {
//       borderBottomLeftRadius: 10,
//       borderTopLeftRadius: 10,
//       height: '95%',
//       width:'100%'
//     },
//     contentStyle: {
//       width: '100%',
//       flexWrap: 'wrap',
//       fontSize: 13,
//       lineHeight: 17,
//     },
//     contentImg: {
//       width: '35%',
//       justifyContent:'flex-start'
//     },
//     contentContainer: {
//       width: '64%',
//       marginLeft: '3%',
//     },
//     textheading: {
//       color: '#272071',
//       fontSize: 22,
//       fontWeight: 'bold',
//     },
//     userStyle: {
//       color: color.btnColor,
//     },
//     iconCont: {
//       flexDirection: 'row',
//       alignItems: 'center',
//       marginTop: 4,
//     },
//     iconText: {
//       fontSize: 20,
//       paddingLeft: 5,
//       color: color.default,
//     },
//     iconStyle: {
//       color: color.btnColor,
//     },
//   });

export default Voltotalservinghour;
