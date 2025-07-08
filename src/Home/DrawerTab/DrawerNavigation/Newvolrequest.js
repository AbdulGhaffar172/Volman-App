import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    Image,
    Touchable,
    TextInput,
    TouchableOpacity
  } from 'react-native';
  import React, { useEffect, useState } from 'react';
  import Header from '../../../Component/Header';
  import Entypo from 'react-native-vector-icons/Entypo';
  import HomeStackwithoutsearch from '../../../Component/HomeStackwithoutsearch';
  import VolunteerManagmentHeader from '../../../Component/Voluntermangementheader';
  import Icon from 'react-native-vector-icons/MaterialIcons';
  import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
  import color from '../../../Assets/colors/colors';
  import { useIsFocused } from '@react-navigation/native';
  import style from 'react-native-date-picker-select/style';
  import { APIS } from '../../../Apiurls/Apis';
  import { useNavigation } from '@react-navigation/native';
  import Modal from 'react-native-modal';
  const VolunteerData = ({ item }) => {
    return (
      <View style={Styles.maincard}>
        
        <View style={Styles.innerCard}>
        
          <View style={{}}>
          <TouchableOpacity
          style={{justifyContent:'flex-start'}}
          >
          <Entypo
                name='circle-with-cross'
                size={25}
                color={color.btnColor}

              />
          </TouchableOpacity>
             
            

            <View
              style={{ borderRadius: 30, marginLeft: 20, elevation: 10 }}
            >
              <Image
                source={require('../../../Assets/volunteer.jpeg')}
                resizeMode="cover"
                style={{ width: '85%', height: 115, marginRight: 10, borderRadius: 65, elevation: 20 }}
              />


            </View>


          
            <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <View style={Styles.iconviewtwo}>
                <View style={{ width: '100%', marginLeft: 10 }}>
                  {item.first_name === null ||
                    item.last_name === null ? null : (
                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: 'bold',
                        color: '#1C1C4C',
                      }}>
                      {item.first_name} {item.last_name}
                    </Text>
                  )}
                </View>
               
              </View>

              <View style={Styles.iconview}>
                {item.email === null ? null : (
                  <>
                   
                    <Text style={Styles.Text}>{item.email}</Text>
                  </>
                )}
              </View>

             

              <View
                style={{ flexDirection: 'row',width:75,marginLeft:-60}}>
                <View style={Styles.iconview}>
                  {item.event_date === null ? null : (
                    <>
                      {/* <Icon
                        name="local-phone"
                        size={17}
                        style={{color: color.btnColor}}
                      /> */}
                      <Text style={Styles.Text}>{item.event_date}</Text>
                    </>
                  )}
                </View>

                <View style={Styles.iconview}>
                  {item.event_end_date === null ? null : (
                    <>
                      {/* <Icon
                        name="local-phone"
                        size={17}
                        style={{color: color.btnColor}}
                      /> */}
                      <Text style={Styles.Text}>{item.event_end_date}</Text>
                    </>
                  )}
                </View>
              </View>

              <View
               onPress={() => navigation.navigate('VolunteerInfo')}
              style={{ marginTop: 10, width: 100, height: 30, backgroundColor: 'white', borderRadius: 20, alignItems: 'center', justifyContent: 'center',borderColor:'blue',borderWidth:2 }}
            >
              <Text
                style={{ fontWeight: 'bold', fontSize: 14, color: 'black' }}
              >
                View Request
              </Text>
            </View>
            
            </View>
          </View>
</View>
      </View>
    );
  };
  const Newvolrequest = () => {
    const navigation = useNavigation();
    const [isModalVisible, setModalVisible] = useState(false);
  
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };
  
    const [open, setOpen] = useState(false);
    const isFocused = useIsFocused();
    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);


    const [isloading, setisLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');


    const GetVoulnteer = () => {
      setisLoading(true);
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "PHPSESSID=f3odp7jbilfq0205c2il2hju8e");

      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      };
      
  
      fetch(`https://fisdemoprojects.com/volmanNew/api/membership/org-get-request/org/${global.org_id}`, requestOptions)
    .then(response => response.json())
    .then(result => {
      if (result.status === "success") {
        // Convert the data object to an array of values
        const dataArray = Object.values(result.data);
        setData(dataArray); 
       
      }
      setisLoading(false);
    })
    .catch(error => {
      console.log('error', error);
      setisLoading(false);
    });
  
    };
    console.log(data,'newvoldata')
    useEffect(() => {
      GetVoulnteer();
    }, [isFocused]);


    const GetVoulnteer1 = () => {
      setisLoading(true);
      const myHeaders = new Headers();
      myHeaders.append("Cookie", "PHPSESSID=f3odp7jbilfq0205c2il2hju8e");

      const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      };
      
  
      fetch(`https://fisdemoprojects.com/volmanNew/api/organizations/pending-event-request?org_id=${global.org_id}`, requestOptions)
    .then(response => response.json())
    .then(result => {
      if (result.status === "success") {
        // Convert the data object to an array of values
        const dataArray = Object.values(result.data);
        console.log(dataArray,'dataarray')
        setData1(dataArray); 
       
      }
      setisLoading(false);
    })
    .catch(error => {
      console.log('error', error);
      setisLoading(false);
    });
  
    };
    console.log(data1,'newvolda111ta')
    useEffect(() => {
      GetVoulnteer1();
    }, [isFocused]);



    // Filtered data based on search input
    const filteredData = Array.isArray(data) ? data.filter(item => {
      const fullName = `${item.first_name || ''} ${item.last_name || ''}`.toLowerCase();
      return fullName.includes(searchTerm.toLowerCase());
    }) : []; // Fallback to an empty array if data is not an array

    
    return (
      <View style={Styles.mainContainer}>
        <VolunteerManagmentHeader
          onPress={() => {
            navigation.openDrawer();
          }}
          onPressnotification={() => {
            navigation.navigate('notification');
          }}
        />
  
        {/* <View
          style={{
            height: 40,
            marginTop: 10,
            flexDirection: 'row',
            marginTop: 10,
            flexDirection: 'row-reverse', 
  
            alignItems: 'center',
            paddingHorizontal: 16,
          }}>
          <TouchableOpacity
            onPress={() => {
              toggleModal();
            }}>
            <MaterialCommunityIcons
              name="filter"
              size={30}
              style={{color: color.btnColor, marginLeft: 10}}
            />
          </TouchableOpacity>
         
  
          <Text
            style={{
              color: color.btnColor,
              fontSize: 22,
              fontWeight: 'bold',
            }}>
            Filter
          </Text>
        </View> */}
        {/* <Modal
            transparent={true}
            isVisible={isModalVisible}
            style={style.modalContainer}
            >
            <View style={{backgroundColor: 'white', height: '30%'}}>
              <View
                style={{
                  marginTop: 10,
                  marginLeft: 5,
                }}>
                <Text
                  style={{
                    color: color.purple,
                    fontSize: 22,
                    fontWeight: 'bold',
                  }}>
                  Filter By:
                </Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                
                }}>
           <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <View style={Styles.buttonContainer}>
                    <TouchableOpacity
                      style={Styles.loginBtn}
                      onPress={() => {
                        toggleModal(false);
                      }}
                      
                      >
                      <Text style={Styles.loginText}>Apply</Text>
                    </TouchableOpacity>
                  </View>
                </View>
  
                 
              </View>
            </View>
          </Modal> */}
           <TextInput
        style={{ height: 40, borderColor: 'gray',color:"black", borderWidth: 1, margin: 10, paddingHorizontal: 10,borderRadius:20,backgroundColor:'white' }}
        placeholder="Search by name"
        placeholderTextColor="gray"
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
  
        {isloading === true ? (
          <View style={Styles.IndicatorView}>
            <ActivityIndicator size={30} color={color.btnColor} />
          </View>
        ) : (
          <>
          
          <FlatList
              data={filteredData}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity 
                           style={{}} // Ensure the touchable area spans the full width
                    onPress={() =>{
                            global.first_name=item.first_name,
                            global.phone=item.phone,
                            global.newreqemail=item.email,
                            global.street_name=item.street_name,
                            global.volreqid=item.id
                            global.qualif=item.qualification,
                            global.abotme=item.about_me,
                            global.occup=item.occupation,
                           navigation.navigate('VolunteerInfo', { item })}}>
      <VolunteerData item={item}
      
      />

      




    </TouchableOpacity>
              )}
            />
            
            <FlatList
              data={data1}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity 
                           style={{}} // Ensure the touchable area spans the full width
                    onPress={() =>{
                            global.efirst_name=item.first_name,
                            global.ephone=item.phone,
                            global.enewreqemail=item.email,
                            global.estreet_name=item.street_name,
                            global.evolreqid=item.id
                           navigation.navigate('OrgacceteventInfo', { item })}}>
      <VolunteerData item={item}
      
      />

      




    </TouchableOpacity>
              )}
            />
            
            
            </>
           
        
        )}
      </View>
    );
  };
  
  export default Newvolrequest;
  const Styles = StyleSheet.create({
    maincard: {
      width: '45%',
      flex: 1,
      flexDirection: 'row',
      
      backgroundColor: 'white',
      margin: 10,
      borderRadius: 10,
      elevation: 6,
    },
    mainContainer: { flex: 1, width: '100%' },
    innerCard: {
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: 10,
      padding: 10,
      width: '10%',
    },
    iconview: {
      
      
      marginTop: 6,
      width: '90%',
      
    },
    iconviewtwo: {
      alignItems: 'center',
      flexDirection: 'row',
      marginTop: 6,
      justifyContent: 'space-between',
      width: '68%',
    },
    Text: { fontSize: 12, paddingLeft: 5, color: 'black' },
    IndicatorView: {
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
    },
    buttonContainer: {
      width: '100%',
  
      alignItems: 'center',
      marginTop: 20,
    },
    loginText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: color.white,
    },
    loginBtn: {
      paddingHorizontal: 20,
      backgroundColor: color.purple,
      paddingVertical: 15,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 6,
      width: '60%',
    },
  });
  