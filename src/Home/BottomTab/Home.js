import { View, Text } from 'native-base';
import React, { useState ,useEffect,useCallback} from 'react';
import HomeStacktopview from '../../Component/HomeStacktopview';
import { useNavigation } from '@react-navigation/native';
import {
  Dimensions,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ToastAndroid,
  FlatList,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Icon3 from 'react-native-vector-icons/Entypo';
import color from '../../Assets/colors/colors';
import DashboardCardtwo from '../../Component/Dashboardcardtwo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import Entypo from 'react-native-vector-icons/Entypo'
import AntDesign from 'react-native-vector-icons/AntDesign'

import {useIsFocused,useFocusEffect} from '@react-navigation/native';



function VolunteerHome() {
  const { width, height } = Dimensions.get('window');
  const navigation = useNavigation();
  const [search, setSearch] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const [isModalVisible1, setModalVisible1] = useState(false);
  const toggleModal1 = () => {
    setModalVisible1(!isModalVisible1);
  };



  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [pastevent, setPastEvent] = useState(0);
  const [volunteerCount, setVolunteerCount] = useState(0);
  const [cancelevent, setcancelevent] = useState(0);
  const [CertificateRqttcount, setcertificateRqtcount] = useState(0);
  const [planned, setplanned] = useState(0);
  // const tableData = [
  //   ['Organiztion 1', '0 hr'],
  //   ['Organiztion 2', '0 hr'],
  //   ['Organiztion 3', '0 hr'],
  //   ['Organiztion 4', '0 hr'],
  //   ['Organiztion 5', '0 hr'],
  //   ['Organiztion 6', '0 hr'],
  // ];
  const [activeevent, setActiveEvent] = useState(0);
  const [orgcount,setorgcount]=useState(0);
  const [hour,sethour]=useState(0);

  const isfocused = useIsFocused();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [openStartDatePicker, setOpenStartDatePicker] = useState(false);
  const [openEndDatePicker, setOpenEndDatePicker] = useState(false);
  const [organizationTitle, setOrganizationTitle] = useState("");
  const [data, setData] = useState([]);
  const [selectedOrgId, setSelectedOrgId] = useState(''); // For storing selected organization ID
  const [selectedOrgTitle, setSelectedOrgTitle] = useState(''); 
  const formatDate = (date) => date?.toISOString().split('T')[0];
  const handleRequest = () => {
    fetchData(1);
  };
  const getOrganizations = () => {
    const requestOptions = {
      method: 'GET',
    };
  
    fetch(`https://fisdemoprojects.com/volmanNew/api/registered-organization-record.php?user_id=${global.userid}`, requestOptions)
      .then(response => response.json())
      .then(({ member__join__orgs, response }) => {
        console.log(member__join__orgs, 'joinedorg');
        if (member__join__orgs && Array.isArray(member__join__orgs)) {
          setData(member__join__orgs); // Set fetched data
        } else {
          console.log('No organizations joined');
          setData([]); // Set an empty array if no organizations
        }
      })
      .catch(error => {
        console.error('Error fetching organizations:', error);
        setData([]); // Ensure `data` is still an array if there's an error
      });
  };
  

  useFocusEffect(
    React.useCallback(() => {
      getOrganizations(); // Call the fetch function on focus
    }, [])
  );

  // const formatDate = (date) => (date ? date.toISOString().split("T")[0] : null);

  const fetchDataupdate = async (request) => {
    try {
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "PHPSESSID=54fo41p2boc76ttblpq60filr8");

      const response = await fetch(
        `https://fisdemoprojects.com/volmanNew/api/volunteer_date_filter_certificate.php?user_id=${global.userid}&start_date=${formatDate(
          startDate
        )}&end_date=${formatDate(endDate)}&organization_title=${organizationTitle}&request=${request}`,
        {
          method: "GET",
          headers: myHeaders,
          redirect: "follow",
        }
      );

      const result = await response.json();
      console.log(result, "tabledata");

      setTableData(result.events || []); // Store the events array or an empty array
      if (result.org_insert_status && result.org_insert_status.length > 0) {
        // Show the first message in org_insert_status as a toast
        ToastAndroid.show(result.org_insert_status[0], ToastAndroid.SHORT);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  

  const fetchData = async (request) => {
    try {
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "PHPSESSID=54fo41p2boc76ttblpq60filr8");

      const response = await fetch(
        `https://fisdemoprojects.com/volmanNew/api/volunteer_date_filter_certificate.php?user_id=${global.userid}&start_date=${formatDate(startDate)}&end_date=${formatDate(endDate)}&organization_id=${selectedOrgId}&request=${request}`,
        {
          method: "GET",
          headers: myHeaders,
          redirect: "follow"
        }
      );
      const result = await response.json();
      console.log(result,"tabledata")
      setTableData(result.events || []); // Store the events array or an empty array
      if (result.org_insert_status && result.org_insert_status.length > 0) {
        // Show the first message in org_insert_status as a toast
        ToastAndroid.show(result.org_insert_status[0], ToastAndroid.SHORT);
      }

    } catch (error) {
      console.error("Error request fetching data:", error);
    }
  };


 useEffect(() => {
    if (startDate && endDate) {
      fetchData();
    }
  }, [startDate, endDate]);

  const handleSelection = (orgId) => {
    setSelectedOrgId(orgId);
    const selectedOrg = data.find((org) => org.organization_id === orgId); // Find the selected organization

    if (selectedOrg && selectedOrg.Title !== undefined) {
      setSelectedOrgTitle(selectedOrg.Title); // Set the title if defined
    } else {
      console.log("Undefined value encountered in Title:", selectedOrg); // Log the undefined case
      setSelectedOrgTitle(""); // Clear the title in case of undefined
    }
  };
  global.orgttl=selectedOrgTitle;
  console.log('seletitle',selectedOrgTitle);

  const ActiveEvent = () => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=mi0p7ooa32milnavlfdl8gv1li");
  
    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };
  
    fetch(`https://fisdemoprojects.com/volmanNew/api/volunteer_active_events.php?user_id=${global.userid}`, requestOptions)
      .then((response) => response.json())
      .then((result) => {
        console.log('activeResult:', result);
        if (result.success) {
          setActiveEvent(result.count);
        } else {
          setActiveEvent(0);
        }
      })
      .catch((error) => console.log('error', error));
  };

  const Hourcount = () => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=mi0p7ooa32milnavlfdl8gv1li");
  
    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };
  
    fetch(`https://fisdemoprojects.com/volmanNew/api/total_serving_hours_volunteer.php?user_id=${global.userid}`, requestOptions)
      .then((response) => response.json())
      .then((result) => {
        console.log('total_serving_hours:', result);
        if (result.success) {
          sethour(result.total_serving_hours);
        } else {
          sethour(0);
        }
      })
      .catch((error) => console.log('error', error));
  };

  const orgeventcount = () => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=mi0p7ooa32milnavlfdl8gv1li");
  
    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };
  
    fetch(`https://fisdemoprojects.com/volmanNew/api/count_joined_orgs/${global.userid}`, requestOptions)
      .then((response) => response.json()) // Parse response as JSON
      .then(result => {
        console.log('Result: ', result); // Log the full result for debugging
        const orgCount = result.count; // Save count in a constant
        console.log('orgacount: ', orgCount); // Log the count
        setorgcount(orgCount); // Update state with the count
      })
      .catch(error => console.log('error', error));
  };
  
  
  const PastEventCount = () => {
    const myHeaders = new Headers();
    myHeaders.append('Cookie', 'PHPSESSID=uv5cn9t4ibccjtpbtum9can19o');
    
    const requestOptions = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };
  
    fetch(`https://fisdemoprojects.com/volmanNew/api/volunteer_complete_events.php?user_id=${global.userid}`, requestOptions)
      .then(response => response.json())
      .then(result => {
        console.log('Completed count:', result);
        if (result.success) {
          setPastEvent(result.count);
        } else {
          setPastEvent(0);
        }
      })
      .catch(error => console.log('Error:', error));
  };
  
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
      'https://fisdemoprojects.com/volmanNew/api/volunteer_cancel_events.php',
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
    formdata.append('user_id', global.userid);
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };
    fetch(
      'https://fisdemoprojects.com/volmanNew/api/volunteer_upcoming_events.php',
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


  useEffect(() => {
    ActiveEvent();
    PastEventCount();
   
    CancelEventCOunt();
   
    Plannedeventscount();
    orgeventcount();
    Hourcount();
   
  }, [isfocused]);

  return (
    <View style={{ width: width, flex: 1 }}>
      {search === false ? (
        <HomeStacktopview
          onPress={() => {
            navigation.openDrawer();
          }}
          onPressnotification={() => {
            navigation.navigate('notification');
          }}
          onPressSearch={() => {
            setSearch(true);
            console.log(search);
          }}
        />
      ) : (
        <View style={styles.Inputboxcontainer}>
          <Icon3
            name={'magnifying-glass'}
            size={25}
            color={color.btnColor}></Icon3>
          <TextInput
            placeholder="Search"
            style={{ fontSize: 15, marginHorizontal: 10, flex: 1 }}
          />

          <TouchableOpacity
            onPress={() => {
              setSearch(false);
            }}>
            <Icon3 name={'cross'} size={25} color={color.btnColor}></Icon3>
          </TouchableOpacity>
        </View>
      )}
      <View
        style={{ alignItems: 'center', justifyContent: 'center' }}
      >
        <Text
          style={{ fontWeight: 'bold', fontSize: 20, color: color.purple, marginTop: 11 }}
        >
          Welcome {global.Firstname}
        </Text>
      </View>


      <View style={{ alignItems: 'center', marginTop: 20 }}>
        <View
          style={{
            height: '60%',
            width: '90%',
            backgroundColor: 'white',
            elevation: 3,
            borderRadius: 20,
            alignItems: 'center'
          }}>
          <View
            style={{ backgroundColor: color.btnColor, height: '16%', width: '100%', borderTopRightRadius: 20, borderTopLeftRadius: 20, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text
              style={{ fontStyle: 'italic', color: 'white', fontWeight: 'bold', fontSize: 22 }}
            >
              Events
            </Text>
          </View>

          <View style={{ flexDirection: 'column',marginTop:20 }}>
            <DashboardCardtwo
              icon={'calendar-text'}
              count={activeevent}
              Heading={'Active'}
              onPress={() => {
                navigation.navigate('VolInprogress');
              }}

            />

            <DashboardCardtwo
              icon={'calendar-star'}
              count={planned}
              Heading={'Planned'}
              onPress={() => {
                navigation.navigate('Volupcoming');
              }}
            />


            <DashboardCardtwo
              icon={'calendar-check'}
              count={pastevent}
              Heading={'Completed'}
              onPress={() => {
                navigation.navigate('VolPast');
              }}
              style={{ marginRight:0 }}
            />

            <DashboardCardtwo
              icon={'calendar-remove'}
              count={cancelevent}
              Heading={'Cancelled'}
              onPress={() => {
                navigation.navigate('VolCancel');
              }}
              style={{ marginRight:0 }}
            />
          </View>
        </View>
      </View>

      <View style={{ alignItems: 'center', marginTop: '-32%' }}>
        <View
          style={{
            height: '45%',
            width: '90%',
            backgroundColor: 'white',
            elevation: 3,
            borderRadius: 20,
            alignItems: 'center'
          }}>
          <View
            style={{ backgroundColor: color.btnColor, height: '25%', width: '100%', borderTopRightRadius: 20, borderTopLeftRadius: 20, alignItems: 'center', justifyContent: 'center' }}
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
              count={orgcount}
              Heading={'My Organizations'}
              onPress={() => {
                navigation.navigate('HomeBottomTab');
              }}
              style={{ marginTop:13,marginLeft:3 }}

              
            />
            <View style={{ width: 10 }}></View>
            <DashboardCardtwo
              icon={'timelapse'}
              count={hour}
              Heading={'Total Serving Hours'}
              onPress={() => {
                global.hourcount=hour;
                navigation.navigate('Voltotalservinghour');
              }}
              style={{ marginRight:11 }}
            />
          </View>


        </View>
      </View>



      <TouchableOpacity
        onPress={() => {
          toggleModal();
        }}

        style={{
          alignItems: 'center', justifyContent: 'center',

          marginTop: '-45%',
          marginLeft: '20%', marginRight: 14, width: "59%", height: 50, backgroundColor: '#1d224f', borderRadius: 10, flexDirection: 'row'

        }}>
        <MaterialCommunityIcons
          name='star-circle'
          size={30}
          color='white'
        />
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
          Request Certificate
        </Text>


      </TouchableOpacity>

      {/* <Modal
        transparent={true}
        isVisible={isModalVisible}
        style={styles.modalContainer}>
        <View
          style={{ backgroundColor: 'white', height: '65%', borderRadius: 10 }}>
          <View
            style={{ backgroundColor: color.btnColor, height: '10%', width: '100%', borderTopRightRadius: 10, borderTopLeftRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10 }}
          >
            <Text
              style={{ color: 'white', fontWeight: 'bold', fontSize: 22 }}
            >
              Certificate Request
            </Text>


            <TouchableOpacity
              onPress={() => toggleModal(false)}
              style={{}}>
              <Entypo
                name="cross"
                size={24}
                color="white"
              />

            </TouchableOpacity>
          </View>

        
          <View
            style={{
              flexDirection: 'row',
              marginTop: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}>

            <View style={styles.from}>
              <Text
                style={{
                  fontWeight: 'bold', fontSize: 18, marginRight: '20%'
                }}
              >Date From*
              </Text>

              <TouchableOpacity
                onPress={() => setOpen(true)}
                style={styles.datePickerButton}>
                <MaterialCommunityIcons
                  name="calendar-range-outline"
                  size={24}
                  color="#333"
                />
                <Text style={styles.selectedDateText}>
                  {date.toISOString().split('T')[0]}
                </Text>
              </TouchableOpacity>

              <DatePicker
                modal
                open={open}
                date={date}
                onConfirm={date => {
                  setOpen(false);
                  setDate(date);
                }}
                onCancel={() => {
                  setOpen(false);
                }}
              />
            </View>
            <View style={styles.container}>
              <Text
                style={{
                  fontWeight: 'bold', fontSize: 18,
                }}
              >
                Date To*
              </Text>
              <TouchableOpacity
                onPress={() => setOpen(true)}
                style={styles.datePickerButton}>
                <MaterialCommunityIcons
                  name="calendar-range-outline"
                  size={24}
                  color="#333"
                />
                <Text style={styles.selectedDateText}>
                  {date.toISOString().split('T')[0]}
                </Text>
              </TouchableOpacity>
              <DatePicker
                modal
                open={open}
                date={date}
                onConfirm={date => {
                  setOpen(false);
                  setDate(date);
                }}
                onCancel={() => {
                  setOpen(false);
                }}
              />
            </View>
          </View>
         
          <View
            Style={{ backgroundColor: 'red', borderWidth: 1, margin: 10 }}
          >
            {tableData.map((row, rowIndex) => (
              <View key={rowIndex} style={{ flexDirection: 'row' }}>
                <View style={{ flex: 1, borderBottomWidth: 1, borderColor: 'black' }}>
                  <Text style={{ padding: 10 }}>{row[0]}</Text>
                </View>
                <View style={{ flex: 1, borderBottomWidth: 1, width: 1, borderColor: 'black' }}>
                  <Text style={{ padding: 10 }}>{row[1]}</Text>
                </View>
                <TouchableOpacity
                  style={{
                    flex: 1,
                    borderBottomWidth: 1,
                    borderColor: 'black',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: color.Green,
                    marginRight: 10,
                    marginBottom: 2
                  }}
                  onPress={() => {
                    toggleModal1();
                  }}
                >
                  <Text style={{ padding: 10, textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: 16 }}>Request</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <View style={{ marginBottom: '5%' }} />
        </View>
      </Modal> */}

{/* <Modal transparent={true} visible={isModalVisible} style={styles.modalContainer}>
      <View style={{ backgroundColor: 'white', height: '65%', borderRadius: 10 }}>
        
        <View style={{ backgroundColor: 'blue', height: '10%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10 }}>
          <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 22 }}>Certificate Request</Text>
          <TouchableOpacity onPress={() => toggleModal(false)}>
            <Entypo name="cross" size={24} color="white" />
          </TouchableOpacity>
        </View>

        
        <View style={{ flexDirection: 'row', marginTop: 20, justifyContent: 'center' }}>
          <View style={styles.from}>
            <Text style={{ fontWeight: 'bold', fontSize: 18, marginRight: '20%' }}>Date From*</Text>
            <TouchableOpacity onPress={() => setStartDate(true)} style={styles.datePickerButton}>
              <MaterialCommunityIcons name="calendar-range-outline" size={24} color="#333" />
              <Text style={styles.selectedDateText}>
  {startDate ? startDate.toISOString().split('T')[0] : 'Select Start Date'}
</Text>

            </TouchableOpacity>
            <DatePicker modal open={startDate} date={startDate} onConfirm={date => setStartDate(date)} onCancel={() => setStartDate(false)} />
          </View>

          <View style={styles.to}>
            <Text style={{ fontWeight: 'bold', fontSize: 18 }}>Date To*</Text>
            <TouchableOpacity onPress={() => setEndDate(true)} style={styles.datePickerButton}>
              <MaterialCommunityIcons name="calendar-range-outline" size={24} color="#333" />
              <Text style={styles.selectedDateText}>
  {endDate ? endDate.toISOString().split('T')[0] : 'Select End Date'}
</Text>

            </TouchableOpacity>
            <DatePicker modal open={endDate} date={endDate} onConfirm={date => setEndDate(date)} onCancel={() => setEndDate(false)} />
          </View>
        </View>

        
        <View style={{ borderWidth: 1, margin: 10 }}>
          {tableData.map((event, index) => (
            <View key={index} style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: 'black', padding: 10 }}>
              <Text style={{ flex: 2 }}>{event.title}</Text> 
              <Text style={{ flex: 1 }}>{event.hr}</Text>      
              <TouchableOpacity style={styles.requestButton} onPress={() => fetchData()}>
                <Text style={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>Request</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    </Modal> */}
  

  <Modal transparent={true} visible={isModalVisible} style={styles.modalContainer}>
  <View style={{ backgroundColor: "white", height: "80%", borderRadius: 10,elevation:9}}>
    {/* Header */}
    <View
      style={{
        backgroundColor: "#1d224f",
        height: "10%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 10,
        borderTopLeftRadius:10,
        borderTopRightRadius:10,
        elevation:7
      }}
    >
      <Text style={{ color: "white", fontWeight: "bold", fontSize: 22 }}>Certificate Request</Text>
      <TouchableOpacity onPress={() => toggleModal(false)}>
        <Entypo name="cross" size={24} color="white" />
      </TouchableOpacity>
    </View>

    {/* Date Range */}
    <View style={{ flexDirection: "row", marginTop: 20, justifyContent: "center" }}>
      {/* Start Date */}
      <View style={styles.from}>
        <Text style={{ fontWeight: "bold", fontSize: 18 }}>Date From*</Text>
        <TouchableOpacity onPress={() => setOpenStartDatePicker(true)} style={styles.datePickerButton}>
          <MaterialCommunityIcons name="calendar-range-outline" size={24} color="#333" />
          <Text style={styles.selectedDateText}>{formatDate(startDate) || "Select Start Date"}</Text>
        </TouchableOpacity>
        <DatePicker
          modal
          open={openStartDatePicker}
          date={startDate || new Date()}
          onConfirm={(date) => {
            setOpenStartDatePicker(false);
            setStartDate(date);
          }}
          onCancel={() => setOpenStartDatePicker(false)}
          mode="date"
        />
      </View>

      {/* End Date */}
      <View style={styles.to}>
        <Text style={{ fontWeight: "bold", fontSize: 18 }}>Date To*</Text>
        <TouchableOpacity onPress={() => setOpenEndDatePicker(true)} style={styles.datePickerButton}>
          <MaterialCommunityIcons name="calendar-range-outline" size={24} color="#333" />
          <Text style={styles.selectedDateText}>{formatDate(endDate) || "Select End Date"}</Text>
        </TouchableOpacity>
        <DatePicker
          modal
          open={openEndDatePicker}
          date={endDate || new Date()}
          onConfirm={(date) => {
            setOpenEndDatePicker(false);
            setEndDate(date);
          }}
          onCancel={() => setOpenEndDatePicker(false)}
          mode="date"
        />
      </View>
    </View>

    {/* Organization Title Input */}
    {/* <View style={{ margin: 10 }}>
      <Text style={{ fontWeight: "bold", fontSize: 18 }}>Organization Title</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter Organization Title"
        value={organizationTitle}
        onChangeText={setOrganizationTitle}
      />
    </View> */}

<View style={{ padding: 20 }}>
    <Picker
      selectedValue={selectedOrgId}
      onValueChange={value => handleSelection(value)}
      style={{ height: 50, width: '100%', borderWidth: 1, borderColor: '#ccc' }}
    >
      <Picker.Item label="Select an Organization" value="" />
      {Array.isArray(data) && data.length > 0 ? ( // Check if data is an array and has items
        data.map(org => {
          if (!org.Title) {
            console.log('Undefined Title for organization:', org);
            return null; // Skip rendering undefined titles
          }
          return (
            <Picker.Item
              key={org.organization_id}
              label={org.Title}
              value={org.organization_id}
            />
          );
        })
      ) : (
        <Picker.Item label="No Organizations Found" value="" />
      )}
    </Picker>
  </View>


    {/* Table Data */}
    <View style={{ flex: 1, marginBottom: 10 }}>
      {/* Table Header */}
      <View style={[styles.tableRow, { backgroundColor: "#f0f0f0", padding: 10 }]}>
        <Text style={{ flex: 2, fontWeight: "bold", textAlign: "center" }}>Organization Title</Text>
        <Text style={{ flex: 1, fontWeight: "bold", textAlign: "center" }}>Hour</Text>
        <Text style={{ flex: 3, fontWeight: "bold", textAlign: "center" }}>Events</Text>
      </View>

      {/* Table Data */}
      <FlatList
        data={tableData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.tableRow}>
            <Text style={{ flex: 2, textAlign: "center" }}>{global.orgttl}</Text>
            <Text style={{ flex: 1, textAlign: "center" }}>{item.hr}</Text>
            <Text style={{ flex: 3, textAlign: "center" }}>{item.title}</Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={{ textAlign: "center", marginTop: 20 }}>No data available</Text>
        )}
      />
    </View>

    {/* Request Button */}
    {tableData.length > 0 && (
      <View style={{ padding: 10 }}>
        <TouchableOpacity style={styles.requestButton} onPress={handleRequest}>
          <Text style={{ color: "white", fontWeight: "bold", textAlign: "center" }}>Request for Certificate</Text>
        </TouchableOpacity>
      </View>
    )}
  </View>
</Modal>



      <Modal
        transparent={true}
        isVisible={isModalVisible1}
        style={styles.modalContainer}>
<View
zIndex={1}
style={{alignItems:'center',justifyContent:'center'}}
>

<AntDesign
          name='checkcircle'
          size={60}
          color='#1d224f'
          
          />
</View>

        <View
          style={{ backgroundColor: 'white', height: '35%', borderRadius: 10,alignItems:'center',justifyContent:'center',marginTop:'-12%' }}>
             
<Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1d224f', marginLeft: 10 }}>
              Your request for a certificate has been 
            </Text>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1d224f', marginLeft: 10,marginBottom:20 }}>
             sent successfully
            </Text>

          

          <TouchableOpacity
            onPress={() => {
              toggleModal1(false

              );
            }}

            style={{
              alignItems: 'center', justifyContent: 'center',


              width: "35%", height: 50, backgroundColor: '#1d224f', borderRadius: 10,

            }}>

            <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
              Ok
            </Text>


          </TouchableOpacity>

          {/* <View style={{ marginBottom: '5%' }} /> */}
        </View>
      </Modal>
    </View>
  );
}

export default VolunteerHome;
const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: 'white',
    borderRadius: 20,
    marginLeft: 10,
    marginRight: 10,
    margintop: 20,
  },
  loginText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: color.white,
  },
  loginBtn1: {
    paddingHorizontal: 20,
    backgroundColor: color.purple,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    width: '50%',
  },
  buttonContainer: {
    width: '80%',

    alignItems: 'center',
    marginTop: 20,
  },
  DateInnerContainer: {
    flexDirection: 'row',
    height: 50,
    width: '48%',
    borderRadius: 8,
    marginTop: 8,
    backgroundColor: color.white,
    alignItems: 'center',
  },
  selectedDateText: {
    marginLeft: 10,
  },
  from: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: 'white',
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#333',
  },
  loginBtn: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    marginRight: 10,
    marginBottom: 200,
  },
  hometopstack: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#1f3f59',
  },
  hometopstacktext1: {
    marginLeft: 20,
    marginTop: 5,
    marginBottom: 5,
  },
  hometopstacktext2: {
    marginLeft: 150,
    marginTop: 5,
    marginBottom: 5,
  },

  hometopstacktext3: {
    marginLeft: 20,
    marginTop: 5,
    marginBottom: 5,
  },
  Inputboxcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,

    borderColor: color.white,
    backgroundColor: 'white',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 10,
    height: 65,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width:'90%',
    elevation:9
  },
  datePickerButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
  selectedDateText: {
    marginLeft: 10,
  },
 
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    padding: 10,
  },
  requestButton: {
    backgroundColor: "#1d224f",
    padding: 15,
    margin: 10,
    borderRadius: 5,

  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    color:'black',
    height:40
  },
});
