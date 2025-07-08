import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import axios from 'axios';


import Icon from 'react-native-vector-icons/MaterialIcons';
import phoneicon from 'react-native-vector-icons/Entypo';
import color from '../../../Assets/colors/colors';
import {useNavigation} from '@react-navigation/native';
import Header from '../../../Component/Header';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useIsFocused } from '@react-navigation/native';
import RNPrint from 'react-native-print';



const GenerateCertificate = () => {
  console.log(global.regid,'global.regid')
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // console.log('RNPrint:', RNPrint);


   useEffect(() => {
    const fetchData = async () => {
      const url = 'https://fisdemoprojects.com/volmanNew/api/get_certificate.php';

      const formData = new FormData();
      formData.append('org_id', '100'); // Append org_id to the form data

      // console.log(POST Request URL: ${url});
      console.log('Form Data:', formData);

      try {
        const response = await fetch(url, {
          method: 'POST',
          body: formData,
        });

        const data = await response.json();
        console.log('feectch API Response:', data);

        if (data.status === 'error') {
          throw new Error(data.message);
        }

        // Extract the event data and set it in the state
        if (data.data) {
          const eventArray = Object.values(data.data); // Convert the event object to an array
          setEvents(eventArray); // Update the state with the event data
        } else {
          throw new Error('No event data found');
        }
      } catch (error) {
        console.error('Error:', error);
        Alert.alert('Error', error.message || 'Something went wrong');
      }
    };

    fetchData();
  }, []);


  const generatePDF = async () => {
    if (events.length === 0) {
      Alert.alert('Error', 'No event data available');
      return;
    }

    // Transform the API response into an array of events
    const transformedEvents = events;

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Volunteer Appreciation Certificate</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 0;
            padding: 0;
          }
          .certificate-container {
            width: 80%;
            padding: 20px;
            background-color: white;
            border: 1px solid #ccc;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            margin-top: 20px;
          }
          .header, .footer {
            text-align: center;
            color: #1d224f;
          }
          .header h1, .header h2 {
            margin: 0;
          }
          .subheader {
            font-size: 20px;
            font-style: italic;
            margin-top: 5px;
          }
          .presented-to {
            font-size: 25px;
            color: #2e6875;
            font-style: italic;
            margin-top: 20px;
            border-bottom: 1px solid #1d224f;
            text-align: center;
          }
          .details {
            color: #1d224f;
            font-size: 15px;
            text-align: center;
            margin: 20px 0;
          }
          .event-details-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }
          .event-details-table th, .event-details-table td {
            padding: 10px;
            text-align: center;
            border: 1px solid #ddd;
          }
          .event-details-table th {
            background-color: #060B49;
            color: white;
            font-size: 13px;
          }
          .footer-text {
            color: #1d224f;
            text-align: right;
            margin-top: 20px;
          }
          .footer-text h3 {
            font-size: 20px;
            font-weight: bold;
            margin: 0;
          }
        </style>
      </head>
      <body>
        <div class="certificate-container">
          <div class="header">
            <h1>VOLUNTEER</h1>
            <h1>APPRECIATION</h1>
            <h2 class="subheader">Certificate</h2>
          </div>
          <div class="details">
            <p>This Certificate is proudly presented to</p>
            <div class="presented-to">${global.volcert}</div>
            <p>Thank You for all that you do for your Organization and Community!</p>
            <p>Total ${transformedEvents.reduce((total, event) => total + parseInt(event.total_hours || '0'), 0)} hours</p>
          </div>
          <table class="event-details-table">
            <thead>
              <tr>
                <th>Event Name</th>
                <th>Event Date</th>
                <th>Location</th>
                <th>Hours</th>
                <th>Role</th>
                <th>Joining Time</th>
                <th>Leaving Time</th>
              </tr>
            </thead>
            <tbody>
              ${transformedEvents
                .map((event) => `
                <tr>
                  <td>${global.volcert || 'N/A'}</td>
                  <td>${event.event_date || 'N/A'}</td>
                  <td>${event.city || 'N/A'}</td>
                  <td>${event.total_hours || 'N/A'}</td>
                  <td>${event.role || 'N/A'}</td>
                  <td>${event.event_start_date || 'N/A'}</td>
                  <td>${event.event_end_date || 'N/A'}</td>
                </tr>
              `)
                .join('')}
            </tbody>
          </table>
          <div class="footer-text">
            <p>Thank You so much</p>
            <h3>Regards, Volman</h3>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      // Use RNPrint to print the HTML content
      await RNPrint.print({ html: htmlContent });
      Alert.alert('Printing', 'Certificate sent to printer');
    } catch (error) {
      console.log(error,'erororororor')
      Alert.alert('Error', 'Failed to print the certificate');
    }
  };


  const generateCertificate = async (flag) => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=f3odp7jbilfq0205c2il2hju8e");
  
    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };
  
    try {
      const response = await fetch(
        `https://fisdemoprojects.com/volmanNew/api/org/generate-cert?req_id=${global.regid}&flag=${flag}`, 
        requestOptions
      );
      const result = await response.json();
  
      if (flag === 1) {
        Alert.alert("Message", result.message || "No message received.");
      } else {
        console.log("Flag is not set to 1.");
      }
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("Error", "Failed to generate certificate.");
    }
  };
  




 
    const data = [
    {
      Event_Name: 'Health & Social',
      Event_Date: '29-03-2023',
      Location: 'Rawalpindi',
      Hours: '4',
      Role: 'Packager',
      Joining_time: '11:00AM',
      Leaving_time: '3:00PM',
    },
    {
      Event_Name: 'Community Cleanup',
      Event_Date: '15-04-2023',
      Location: 'City Center Park',
      Hours: '3',
      Role: 'Team Leader',
      Joining_time: '9:30 AM',
      Leaving_time: '12:30 PM',
    },
    {
      Event_Name: 'Educational Workshop',
      Event_Date: '05-05-2023',
      Location: 'Local School',
      Hours: '2',
      Role: 'Facilitator',
      Joining_time: '2:00 PM',
      Leaving_time: '4:00 PM',
    },
    {
      Event_Name: 'Food Drive',
      Event_Date: '22-06-2023',
      Location: 'Community Center',
      Hours: '5',
      Role: 'Food Distributor',
      Joining_time: '10:00 AM',
      Leaving_time: '3:00 PM',
    },
  ];


  return (
    <ScrollView >
      {/* <Text style={styles.title}>Volunteer Appreciation Certificate</Text>
      <View style={styles.certificateContent}>
        <Text style={styles.certificateText}>Certificate Preview</Text>
      
      </View> */}
             <Header />
     <View
        style={{
          alignItems: 'center',
         marginTop:20
         
        }}>
        <View
          style={{
            width: '90%',
            backgroundColor: 'white',
            alignItems: 'center',
            height: '75%',
          }}>
          <Text
            style={{
              fontSize: 25,
              color: '#1d224f',
              fontWeight: 'bold',
              marginTop: 20,
            }}>
            Certificate
          </Text>
          <Text style={{fontSize: 25, color: '#1d224f', fontWeight: 'bold'}}>
          of
          </Text>
          <Text style={{fontSize: 20, color: '#1d224f', fontStyle: 'italic'}}>
          Appreciation
          </Text>

          <Text style={{fontSize: 15, color: '#1d224f', marginTop: 30}}>
            This Certificate is proudly presented to
          </Text>
          <Text
            style={{
              borderBottomWidth: 1,
              fontSize: 25,
              color: '#2e6875',
              fontStyle: 'italic',
              marginTop: 15,
            }}>
        { global.volcert}
          </Text>
          <Text style={{fontSize: 15, color: '#1d224f', marginTop: 15}}>
            Thank you for all that you do for your organization
          </Text>

          <Text style={{fontSize: 15, color: '#1d224f', marginTop: 5}}>
            and community!
          </Text>

          <View
          //   style={{alignItems:'flex-start',justifyContent:'flex-start'}}
          >
            {/* <View
              style={{flexDirection: 'row', marginRight: '65%', marginTop: 20}}>
              <MaterialCommunityIcons
                name="clock"
                size={20}
                color={color.linTopClr}
              />
              <Text
              style={{color:'black'}}
              >Total {global.total_hours} hours</Text>
            </View> */}
          </View>
          <View style={{height: 20}}></View>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View style={styles.container}>
              <View style={styles.headerRow}>
                <Text style={styles.columnHeader}>Event Name</Text>
                <Text style={styles.columnHeader}>Event Date</Text>
                <Text style={styles.columnHeader}>Location</Text>
                <Text style={styles.columnHeader}>Hours</Text>
                <Text style={styles.columnHeader}>Role</Text>
                <Text style={styles.columnHeader}>Joining Time</Text>
                <Text style={styles.columnHeader}>Leaving Time</Text>
              </View>
              <FlatList
                data={data}
                keyExtractor={(item, index) => index.toString()}
                // horizontal
                //showsHorizontalScrollIndicator={false}
                renderItem={({item, index}) => (
                  <View
                    style={[
                      styles.dataRow,
                      {backgroundColor: index % 2 == 0 ? '#efeeee' : '#cdcdd7'},
                    ]}>
                    <Text style={styles.dataCell}>{item.Event_Name}</Text>
                    <Text style={styles.dataCell}>{item.Event_Date}</Text>
                    <Text style={styles.dataCell}>{item.Location}</Text>
                    <Text style={styles.dataCell}>{item.Hours}</Text>
                    <Text style={styles.dataCell}>{item.Role}</Text>
                    <Text style={styles.dataCell}>{item.Joining_time}</Text>
                    <Text style={styles.dataCell}>{item.Leaving_time}</Text>
                  </View>
                )}
              />
            </View>
          </ScrollView>
          <View style={{marginLeft: '50%'}}>
            <Text style={{fontSize: 15, color: '#1d224f', marginTop: 15}}>
              Thank you so much
            </Text>

            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#1d224f',
                marginTop: 5,
                marginBottom: 10,
              }}>
              Regards Volman
            </Text>
          </View>
        </View>
      </View>
      <View style={{flexDirection: 'row', justifyContent: 'flex-end',}}>
        <TouchableOpacity
         onPress={() => generateCertificate(1)} 
          style={{
            alignItems: 'center',
            justifyContent: 'center',

            marginBottom: 20,
            marginRight: 14,
            width: '30%',
            height: 50,
            backgroundColor: '#2e6875',
            borderRadius: 10,
            flexDirection: 'row',
          }}>
          <MaterialCommunityIcons name="email" size={30} color="white" />
          <Text
            style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: 'white',
              marginLeft: 10,
            }}>
            Email
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
        onPress={generatePDF}
          style={{
            alignItems: 'center',
            justifyContent: 'center',

            marginBottom: 20,
            marginRight: 14,
            width: '30%',
            height: 50,
            backgroundColor: '#1d224f',
            borderRadius: 10,
            flexDirection: 'row',
          }}>
          {/* <MaterialCommunityIcons
            name="printer-outline"
            size={30}
            color="white"
          /> */}
          <Text
            style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: 'white',
              marginLeft: 10,
            }}>
              View PDF
          </Text>
        </TouchableOpacity>




      </View>

      {/* <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',

          marginBottom: 20,
          marginRight: 14,
          width: '40%',
          height: 50,
          backgroundColor: '#1d224f',
          borderRadius: 10,
          flexDirection: 'row',
        }}>
        <MaterialCommunityIcons
          name="arrow-left-top-bold"
          size={30}
          color="white"
        />
        <Text
          style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: 'white',
            marginLeft: 10,
          }}>
          Reply
        </Text>
      </View> */}




      {/* <View style={styles.buttonContainer}>
        <Button title="Download PDF" onPress={generatePDF} />
      </View> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f3f4f6',
    // height:'36%',
    
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1d224f',
    marginBottom: 20,
  },
  certificateContent: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  certificateText: {
    fontSize: 18,
    color: '#1d224f',
  },
  buttonContainer: {
    marginTop: 20,
    width: '80%',
    marginLeft:35
  },
    card: {
    width: '85%',
    height: 120,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingVertical: 5,
    paddingLeft: 5,
    paddingRight: 15,
    elevation: 5,
  },

  contentIcon: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  imgStyle: {
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
    height: '100%',
    width: '100%',
  },
  contentStyle: {
    width: '100%',
    flexWrap: 'wrap',
    fontSize: 13,
    lineHeight: 17,
  },
  contentImg: {
    width: '35%',
  },
  contentContainer: {
    width: '64%',
    marginLeft: '3%',
  },
  textheading: {
    color: '#272071',
    fontSize: 22,
    fontWeight: 'bold',
  },
  userStyle: {
    color: color.btnColor,
  },
  iconCont: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  iconText: {
    fontSize: 17,
    paddingLeft: 5,
    color: color.default,
  },
  iconStyle: {
    color: color.btnColor,
  },
  container: {
    height:'36%',
    padding: 18,
    backgroundColor: 'white',
    borderRadius: 20,
    marginLeft: 10,
    marginRight: 10,
    margintop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#060B49',
    paddingVertical: 5,
    paddingHorizontal: 10,
    padding: 10,
    height: 60,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,

    width: '100%',
  },
  columnHeader: {
    flex: 1,
    backgroundColor: '#060B49',
    color: 'white',
    padding: 10,
    fontSize: 13,
  },
  dataRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
    // backgroundColor: 'lightblue',
  },
  dataCell: {
    flex: 1,
    // backgroundColor: 'lightblue',

    height: 50,
    padding: 10,

    color: '#2c2c58',
  },

});

export default GenerateCertificate;





// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   ScrollView,
// } from 'react-native';
// import React, {useEffect, useState} from 'react';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import phoneicon from 'react-native-vector-icons/Entypo';
// import color from '../../../Assets/colors/colors';
// import {useNavigation} from '@react-navigation/native';
// import Header from '../../../Component/Header';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import {ceil} from 'lodash';
// import RNHTMLtoPDF from 'react-native-html-to-pdf';
// const GenerateCertificate = () => {
//   const navigation = useNavigation();
//   const data = [
//     {
//       Event_Name: 'Health & Social',
//       Event_Date: '29-03-2023',
//       Location: 'Rawalpindi',
//       Hours: '4',
//       Role: 'Packager',
//       Joining_time: '11:00AM',
//       Leaving_time: '3:00PM',
//     },
//     {
//       Event_Name: 'Community Cleanup',
//       Event_Date: '15-04-2023',
//       Location: 'City Center Park',
//       Hours: '3',
//       Role: 'Team Leader',
//       Joining_time: '9:30 AM',
//       Leaving_time: '12:30 PM',
//     },
//     {
//       Event_Name: 'Educational Workshop',
//       Event_Date: '05-05-2023',
//       Location: 'Local School',
//       Hours: '2',
//       Role: 'Facilitator',
//       Joining_time: '2:00 PM',
//       Leaving_time: '4:00 PM',
//     },
//     {
//       Event_Name: 'Food Drive',
//       Event_Date: '22-06-2023',
//       Location: 'Community Center',
//       Hours: '5',
//       Role: 'Food Distributor',
//       Joining_time: '10:00 AM',
//       Leaving_time: '3:00 PM',
//     },
//   ];

//   return (
//     <View style={{flex: 1}}>
//       <Header />
//       <View
//         style={{
//           alignItems: 'center',
//           justifyContent: 'center',
//           marginTop: -40,
//         }}>
//         <View
//           style={{
//             width: '90%',
//             backgroundColor: 'white',
//             alignItems: 'center',
//             height: '85%',
//           }}>
//           <Text
//             style={{
//               fontSize: 25,
//               color: '#1d224f',
//               fontWeight: 'bold',
//               marginTop: 20,
//             }}>
//             VOLUNTEER
//           </Text>
//           <Text style={{fontSize: 25, color: '#1d224f', fontWeight: 'bold'}}>
//             APPRICIATION
//           </Text>
//           <Text style={{fontSize: 20, color: '#1d224f', fontStyle: 'italic'}}>
//             Certificate
//           </Text>

//           <Text style={{fontSize: 15, color: '#1d224f', marginTop: 30}}>
//             This Certificate is proudly presented to
//           </Text>
//           <Text
//             style={{
//               borderBottomWidth: 1,
//               fontSize: 25,
//               color: '#2e6875',
//               fontStyle: 'italic',
//               marginTop: 15,
//             }}>
//             Zeeshan Ali
//           </Text>
//           <Text style={{fontSize: 15, color: '#1d224f', marginTop: 15}}>
//             Thank You for all that you do for your Organization
//           </Text>

//           <Text style={{fontSize: 15, color: '#1d224f', marginTop: 5}}>
//             and Community!
//           </Text>

//           <View
//           //   style={{alignItems:'flex-start',justifyContent:'flex-start'}}
//           >
//             <View
//               style={{flexDirection: 'row', marginRight: '65%', marginTop: 20}}>
//               <MaterialCommunityIcons
//                 name="clock"
//                 size={20}
//                 color={color.linTopClr}
//               />
//               <Text>Total 5 hours</Text>
//             </View>
//           </View>
//           <View style={{height: 20}}></View>
//           <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
//             <View style={styles.container}>
//               <View style={styles.headerRow}>
//                 <Text style={styles.columnHeader}>Event Name</Text>
//                 <Text style={styles.columnHeader}>Event Date</Text>
//                 <Text style={styles.columnHeader}>Location</Text>
//                 <Text style={styles.columnHeader}>Hours</Text>
//                 <Text style={styles.columnHeader}>Role</Text>
//                 <Text style={styles.columnHeader}>Joining Time</Text>
//                 <Text style={styles.columnHeader}>Leaving Time</Text>
//               </View>
//               <FlatList
//                 data={data}
//                 keyExtractor={(item, index) => index.toString()}
//                 // horizontal
//                 //showsHorizontalScrollIndicator={false}
//                 renderItem={({item, index}) => (
//                   <View
//                     style={[
//                       styles.dataRow,
//                       {backgroundColor: index % 2 == 0 ? '#efeeee' : '#cdcdd7'},
//                     ]}>
//                     <Text style={styles.dataCell}>{item.Event_Name}</Text>
//                     <Text style={styles.dataCell}>{item.Event_Date}</Text>
//                     <Text style={styles.dataCell}>{item.Location}</Text>
//                     <Text style={styles.dataCell}>{item.Hours}</Text>
//                     <Text style={styles.dataCell}>{item.Role}</Text>
//                     <Text style={styles.dataCell}>{item.Joining_time}</Text>
//                     <Text style={styles.dataCell}>{item.Leaving_time}</Text>
//                   </View>
//                 )}
//               />
//             </View>
//           </ScrollView>
//           <View style={{marginLeft: '50%'}}>
//             <Text style={{fontSize: 15, color: '#1d224f', marginTop: 15}}>
//               Thank You so much
//             </Text>

//             <Text
//               style={{
//                 fontSize: 20,
//                 fontWeight: 'bold',
//                 color: '#1d224f',
//                 marginTop: 5,
//                 marginBottom: 10,
//               }}>
//               Regards Volman
//             </Text>
//           </View>
//         </View>
//       </View>
//       <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
//         <View
//           style={{
//             alignItems: 'center',
//             justifyContent: 'center',

//             marginBottom: 20,
//             marginRight: 14,
//             width: '30%',
//             height: 50,
//             backgroundColor: '#2e6875',
//             borderRadius: 10,
//             flexDirection: 'row',
//           }}>
//           <MaterialCommunityIcons name="email" size={30} color="white" />
//           <Text
//             style={{
//               fontSize: 20,
//               fontWeight: 'bold',
//               color: 'white',
//               marginLeft: 10,
//             }}>
//             Email
//           </Text>
//         </View>

//         <View
//           style={{
//             alignItems: 'center',
//             justifyContent: 'center',

//             marginBottom: 20,
//             marginRight: 14,
//             width: '30%',
//             height: 50,
//             backgroundColor: '#1d224f',
//             borderRadius: 10,
//             flexDirection: 'row',
//           }}>
//           <MaterialCommunityIcons
//             name="printer-outline"
//             size={30}
//             color="white"
//           />
//           <Text
//             style={{
//               fontSize: 20,
//               fontWeight: 'bold',
//               color: 'white',
//               marginLeft: 10,
//             }}>
//             Print
//           </Text>
//         </View>
//       </View>

//       <View
//         style={{
//           alignItems: 'center',
//           justifyContent: 'center',

//           marginBottom: 20,
//           marginRight: 14,
//           width: '40%',
//           height: 50,
//           backgroundColor: '#1d224f',
//           borderRadius: 10,
//           flexDirection: 'row',
//         }}>
//         <MaterialCommunityIcons
//           name="arrow-left-top-bold"
//           size={30}
//           color="white"
//         />
//         <Text
//           style={{
//             fontSize: 20,
//             fontWeight: 'bold',
//             color: 'white',
//             marginLeft: 10,
//           }}>
//           Reply
//         </Text>
//       </View>
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   card: {
//     width: '85%',
//     height: 120,
//     flexDirection: 'row',
//     backgroundColor: 'white',
//     borderRadius: 10,
//     paddingVertical: 5,
//     paddingLeft: 5,
//     paddingRight: 15,
//     elevation: 5,
//   },

//   contentIcon: {
//     justifyContent: 'flex-end',
//     alignSelf: 'flex-end',
//   },
//   imgStyle: {
//     borderBottomLeftRadius: 10,
//     borderTopLeftRadius: 10,
//     height: '100%',
//     width: '100%',
//   },
//   contentStyle: {
//     width: '100%',
//     flexWrap: 'wrap',
//     fontSize: 13,
//     lineHeight: 17,
//   },
//   contentImg: {
//     width: '35%',
//   },
//   contentContainer: {
//     width: '64%',
//     marginLeft: '3%',
//   },
//   textheading: {
//     color: '#272071',
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
//   userStyle: {
//     color: color.btnColor,
//   },
//   iconCont: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 4,
//   },
//   iconText: {
//     fontSize: 17,
//     paddingLeft: 5,
//     color: color.default,
//   },
//   iconStyle: {
//     color: color.btnColor,
//   },
//   container: {
//     padding: 18,
//     backgroundColor: 'white',
//     borderRadius: 20,
//     marginLeft: 10,
//     marginRight: 10,
//     margintop: 20,
//   },
//   headerRow: {
//     flexDirection: 'row',
//     backgroundColor: '#060B49',
//     paddingVertical: 5,
//     paddingHorizontal: 10,
//     padding: 10,
//     height: 60,
//     borderTopLeftRadius: 8,
//     borderTopRightRadius: 8,

//     width: '100%',
//   },
//   columnHeader: {
//     flex: 1,
//     backgroundColor: '#060B49',
//     color: 'white',
//     padding: 10,
//     fontSize: 13,
//   },
//   dataRow: {
//     flexDirection: 'row',
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: 'white',
//     // backgroundColor: 'lightblue',
//   },
//   dataCell: {
//     flex: 1,
//     // backgroundColor: 'lightblue',

//     height: 50,
//     padding: 10,

//     color: '#2c2c58',
//   },
// });

// export default GenerateCertificate;
