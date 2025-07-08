import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import HomeStackwithoutsearch from '../Component/HomeStackwithoutsearch';
import {SCREEN_WIDTH} from 'react-native-normalize';
import color from '../Assets/colors/colors';
const {width, height} = Dimensions.get('window');
import DashboardCard from '../Component/DashboardCard';
import DashboardCardtwo from '../Component/Dashboardcardtwo';
import {useIsFocused} from '@react-navigation/native';
import {APIS} from '../Apiurls/Apis';
import {useSafeAreaFrame} from 'react-native-safe-area-context';
import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign';
import LinearGradient from 'react-native-linear-gradient';
import { parseTwoDigitYear } from 'moment';
import PlusButton from './PlusButton';


const Dashboard = props => {
  const isfocused = useIsFocused();
  const [activeevent, setActiveEvent] = useState(0);
  const navigation = useNavigation();
  const [pastevent, setPastEvent] = useState(0);
  const [volunteerCount, setVolunteerCount] = useState(0);
  const [cancelevent, setcancelevent] = useState(0);
  const [CertificateRqttcount, setcertificateRqtcount] = useState(0);
  const [planned, setplanned] = useState(0);
  const [isModalVisible, setModalVisible] = useState(false);
  const [volreqcount,setvolreqcount]=useState(0);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const ApiActiveEvent = () => {
    var myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
    var formdata = new FormData();
    formdata.append('user_id', global.userid);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };
    fetch(
      'https://fisdemoprojects.com/volmanNew/api/organization-active-events.php',
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        //console.log('Result: ',result);
        if (result.success) {
          setActiveEvent(result.count);
        } else {
          setActiveEvent(0);
        }
      })
      .catch(error => console.log('error', error));
  };
  const callApi = () => {
    var myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=326ecb06ca75cb57bef397107597abcc');
    var formdata = new FormData();
    formdata.append('organization_id', global.org_id);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };

    fetch(APIS.OrganizationDetail, requestOptions)
      .then(response => response.json())
      .then(result => {
        global.orgaddress = result.address;
        global.orgdepartment_name = result.department_name;
        global.orgdescription = result.description;
        global.orgemail = result.email;
        global.orgimage = result.image;
        global.orgphone = result.phone;
        global.orgshort_description = result.short_description;
        global.orgtitle = result.title;
        // global.orglongitude = result.longitude;
        // global.orglatitude = result.longitude;
        //console.log(result, 'Organization DashBoard');
      })
      .catch(error => console.log('error', error));
  };
  const PastEventCOunt = () => {
    var myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
    var formdata = new FormData();
    formdata.append('user_id', global.userid);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };
    fetch(
      'https://fisdemoprojects.com/volmanNew/api/organization_complete_event.php',
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        //console.log('Completed Events: ',result);
        if (result.success) {
          setPastEvent(result.count);
        } else {
          setPastEvent(0);
        }
      })
      .catch(error => console.log('error', error));
  };


  const Newvolreqcount = () => {
    var myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
    
    var requestOptions = {
      method: 'GET',
      headers: myHeaders,
      
      redirect: 'follow',
    };
    fetch(
      `https://fisdemoprojects.com/volmanNew/api/org/volunteer-req-count?org_id=${global.org_id}`,
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        console.log('vol req count=', result);
        //console.log('Completed Events: ',result);
        if (result.volreqcount) {
          setvolreqcount(result.volreqcount);
        } else {
          setvolreqcount(0);
        }
      })
      .catch(error => console.log('error', error));
  };
  console.log(volreqcount,'volre')

  const CertificateRequestCount = () => {
    const myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');

    const requestOptions = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };

    fetch(
      `https://fisdemoprojects.com/volmanNew/api/org/certifcate-req-count?org_id=${global.org_id}`,
      requestOptions
    )
    // fetch(
    //   `https://fisdemoprojects.com/volmanNew/api/organization_certifcate_request_count.php?org_id=${global.org_id}`,
    //   requestOptions
    // )
      .then(response => response.json())
      .then(result => {
        if (result.certreqcount !== undefined) {
          setcertificateRqtcount(result.certreqcount); // Update state with certreqcount
        } else {
          console.error('Unexpected API response:', result);
          setcertificateRqtcount(0); // Fallback to 0 if no certreqcount
        }
      })
      .catch(error => {
        console.error('Error fetching certificate request count:', error);
        setcertificateRqtcount(0); // Handle error case
      });
};

  useEffect(() => {
    CertificateRequestCount(); // Call the function when the component mounts
  }, [global.org_id]);

  console.log(CertificateRqttcount,'cr');

  const CancelEventCOunt = () => {
    var myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
    var formdata = new FormData();
    formdata.append('user_id', global.userid);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };
    fetch(
      'https://fisdemoprojects.com/volmanNew/api/organization_canceled_events.php',
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        // console.log('Cancel Events: ',result);
        if (result.success) {
          setcancelevent(result.count);
        } else {
          setcancelevent(0);
        }
      })
      .catch(error => console.log('error', error));
  };

  const Plannedeventscount = () => {
    var myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
    var formdata = new FormData();
    formdata.append('org_id', global.org_id);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };
    fetch(
      'https://fisdemoprojects.com/volmanNew/api/organization-upcomming-event-count.php',
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
         console.log("planned",result);
        if (result.success) {
          setplanned(result.count);

        } else {
          setplanned(0);
        }
      })
      .catch(error => console.log('error', error));
  };
  const countVolunteer = () => {
    var myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
    var formdata = new FormData();
    formdata.append('user_id', global.userid);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };
    fetch(
      'https://fisdemoprojects.com/volmanNew/api/total-volunteer.php',
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        console.log(result,'totalvol')
        if (result.success) {
          setVolunteerCount(result.count);
        } else {
          setVolunteerCount(0);
        }
      })
      .catch(error => console.log('error', error));
  };





  useEffect(() => {
    ApiActiveEvent();
    PastEventCOunt();
    countVolunteer();
    CancelEventCOunt();
    // CertificateRequestCount();
    Plannedeventscount();
    callApi();
    Newvolreqcount();
  }, [isfocused]);

  return (
    <View style={{flex: 1}}>
    <ScrollView style={styles.MainContainer}>
      <HomeStackwithoutsearch
        onPress={() => {
          navigation.openDrawer();
        }}
        onPressnotification={() => {
          navigation.navigate('notification');
        }}
      />

      <View styles={styles.container}>
      

<View
        
        style={{ alignItems: 'center', justifyContent: 'center',paddingTop:10,paddingBottom:10 }}
      >
        <Text
          style={{ fontWeight: 'bold', fontSize: 20, color: color.purple, marginTop: 11 }}
        >
          Welcome {global.Firstname}!
        </Text>
      </View>
          {/* <View
            style={{
              width: '100%',
              height: 50,
              backgroundColor: color.purple,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text
              style={{
                color: color.white,
                alignItems: 'center',
                fontWeight: 'bold',
                fontSize: 22,
              }}>
              Events
            </Text>
          </View> */}

          {/* <View style={{flexDirection: 'row'}}>
            <DashboardCardtwo
              icon={'calendar-text'}
              count={activeevent}
              Heading={'In Progress'}
            />
            <View style={{width: 10}}></View>
            <DashboardCardtwo
              icon={'calendar-clock'}
              count={planned}
              Heading={'Planned'}
            />
          </View>
          <View style={{flexDirection: 'row'}}>
            <DashboardCardtwo
              icon={'calendar-check'}
              count={pastevent}
              Heading={'Completed'}
            />
            <View style={{width: 10}}></View>
            <DashboardCardtwo
              icon={'calendar-remove'}
              count={cancelevent}
              Heading={'Canceled'}
            />
          </View> */}

          {/* <View>
     

      <TouchableOpacity onPress={toggleModal}>
        <Text>Show Modal</Text>
      </TouchableOpacity>

      <Modal isVisible={isModalVisible} onBackdropPress={toggleModal}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Your Modal Content Goes Here</Text>
          <TouchableOpacity onPress={toggleModal}>
            <Text>Close Modal</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View> */}
 
        <View
          style={{
          height:275,
            width: '90%',
            backgroundColor: 'white',
            elevation: 3,
            borderRadius: 20,
            alignItems: 'center',
            marginLeft:20,
            
          }}>
          <View
            style={{ backgroundColor: color.btnColor, height: 50, width: '100%', borderTopRightRadius: 20, borderTopLeftRadius: 20, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text
              style={{ fontStyle: 'italic', color: 'white', fontWeight: 'bold', fontSize: 22 }}
            >
              Events
            </Text>
          </View>

          <View style={{ flexDirection: 'column' ,paddingTop:10}}>
          <DashboardCardtwo
    icon={'calendar-text'}
    count={activeevent}
    Heading={'Active'}
    onPress={() => {
        navigation.navigate('Orgeventcard', { heading: 'Active' }); // Pass heading
    }}
/>

            <DashboardCardtwo
              icon={'calendar-star'}
              count={planned}
              Heading={'Planned'}
              onPress={() => {
                navigation.navigate('Orgeventcard', { heading: 'Planned' });
              }}
            />


            <DashboardCardtwo
              icon={'calendar-check'}
              count={pastevent}
              Heading={'Completed'}
              onPress={() => {
                navigation.navigate('Orgeventcard', { heading: 'Completed' });
              }}
              style={{ marginRight:11 }}
        
            />

            <DashboardCardtwo
              icon={'calendar-remove'}
              count={cancelevent}
              Heading={'Cancelled'}
              onPress={() => {
                navigation.navigate('Orgeventcard', { heading: 'Cancelled' });
              }}
            />
          </View>
        </View>




        <View
        style={{height:20,}}
        >

        </View>
        <View
          style={{
            height: 250,
            width: '90%',
            backgroundColor: 'white',
            elevation: 3,
            borderRadius: 20,
            alignItems: 'center',
            marginLeft:20,
            marginBottom:130
          }}>
          <View
            style={{ backgroundColor: color.btnColor, height: 50, width: '100%', borderTopRightRadius: 20, borderTopLeftRadius: 20, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text
              style={{ fontStyle: 'italic', color: 'white', fontWeight: 'bold', fontSize: 22 }}
            >
              Details
            </Text>
          </View>

          <View style={{ flexDirection: 'column', marginTop: 10 }}>
            <DashboardCardtwo
              icon={'account-group'}
              count={volunteerCount}
              Heading={'Volunteer'}
              onPress={() => {
                navigation.navigate('VolunteerManagment');
              }}
            />
            <View style={{ width: 10 }}></View>
            <DashboardCardtwo
              icon={'timelapse'}
              count={CertificateRqttcount}
              Heading={'Certificate request'}
              onPress={() => {
                navigation.navigate('Volunteercertificaterequest');//GenerateCertificate Volunteercertificaterequest
              }}
            />

<DashboardCardtwo
  icon={'human-male'}
  count={volreqcount}
  Heading={'New volunteer request'}
  onPress={() => {
    navigation.navigate('Newvolrequest'); // VolunteerInfo
  }}
   // Add marginRight here
/>
          </View>


        </View>
      
      {/* <View style={styles.viewbutton} >
        <TouchableOpacity
     style={styles.floatingButton}
      onPress={() => navigation.navigate('addevents')}>
      <LinearGradient
        colors={[color.linTopClr, color.linMidClr, color.linBotClr]}
        style={styles.gradientBackground}
       >
        <AntDesign name="plus" size={35} color="white" />
      </LinearGradient>
    </TouchableOpacity>
    </View> */}
   

          {/* <TouchableOpacity
            style={{width: '100%'}}
            onPress={() => {
              navigation.navigate('MyProjects');
            }}>
            <DashboardCard
              icon={'calendar-text'}
              count={activeevent}
              Heading={'In Progress'}
            />
          </TouchableOpacity> */}

          {/* <TouchableOpacity
            style={{width: '100%'}}
            onPress={() => {
              navigation.navigate('MyProjects');
            }}>
            <DashboardCard
              icon={'calendar-clock'}
              count={planned}
              Heading={'Planned'}
            />
          </TouchableOpacity> */}

          {/* <TouchableOpacity
            style={{width: '100%'}}
            onPress={() => {
              navigation.navigate('OrgPast');
            }}>
            <DashboardCard
              icon={'calendar-check'}
              count={pastevent}
              Heading={'Completed'}
            />
          </TouchableOpacity> */}
          {/* <TouchableOpacity
            style={{width: '100%'}}
            onPress={() => {
              navigation.navigate('MyProjects');
            }}>
            <DashboardCard
              icon={'calendar-remove'}
              count={cancelevent}
              Heading={'Cancelled'}
            />
          </TouchableOpacity> */}
          {/* <View
            style={{
              borderWidth: 2,
              width: '100%',
              marginTop: 20,
              borderColor: '#1C1A4B',
            }}></View>
          <TouchableOpacity
            style={{width: '100%'}}
            onPress={() => {
              navigation.navigate('VolunteerManagment');
            }}>
            <DashboardCard
              icon={'account'}
              count={volunteerCount}
              Heading={'Volunteer'}
            />
          </TouchableOpacity> */}
          {/* <TouchableOpacity
            style={{
              width: '100%',
              marginBottom: 20,
            }}
            onPress={() => {
              navigation.navigate('CertificateRequest');
            }}>
            <DashboardCard
              icon={'message-question'}
              count={CertificateRqttcount}
              Heading={'Certificate Request'}
            />
          </TouchableOpacity> */}

          {/* <DashboardCard
            icon={'event'}
            count={activeevent}
            Heading={'Active Events'}
          /> */}
        </View>
      
    </ScrollView>
    <PlusButton />
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.bodyColor,
    paddingHorizontal: 15,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  MainContainer: {
    width: '100%',
    height: '100%',
    
  },
  horizontalLine: {
    height: 1,
    backgroundColor: 'black', // Change the color as needed
    marginVertical: 10, // Adjust the vertical margin as needed
  },
  viewbutton:{
    position: 'absolute',
    bottom: 55,
    right: 20,
  },

  floatingButton: {
   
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
