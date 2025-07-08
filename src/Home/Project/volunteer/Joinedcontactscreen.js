import {View, Text,TouchableOpacity} from 'react-native';
import React from 'react';
import color from '../../../Assets/colors/colors';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useState,useEffect } from 'react';
import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Entypo from 'react-native-vector-icons/Entypo'
import AsyncStorage from '@react-native-async-storage/async-storage';
const Joincontactscreen = ({route}) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
 console.log(global.joinedOrgId,'global.joinedOrgId');
  const [apiData, setApiData] = useState({});
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [members, setMembers] = useState(0);
 const [phone,setphone]=useState(0);
 const [email,setemail]=useState('');
 const [address,setaddress]=useState('');
const orgid=global.joinedOrgId;
console.log(orgid,'global.joinedOrgId')
//  const organizationId = route?.params?.organizationId;

//  if (!organizationId) {
//    return <Text
//    style={{color:'black'}}
//    >No organization ID provided</Text>; // Fallback if organizationId is undefined
//  } 
 
 // Retrieve organizationId from params
  // const fetchData = async () => {

  //   const myHeaders = new Headers();
  //   myHeaders.append("Cookie", "PHPSESSID=4gvgmd11actjaqnip3sah1u965");

  //   const requestOptions = {
  //     method: "GET",
  //     headers: myHeaders,
  //     redirect: "follow",
  //   };

  //   try {
  //     const response = await fetch(
  //       `https://fisdemoprojects.com/volmanNew/api/org-details/${orgId}`, // Use global orgId here
  //       requestOptions
  //     );

  //     if (!response.ok) {
  //       throw new Error("Network response was not ok");
  //     }

    
  //     const result = await response.json();
  //     if (result.org_details && result.org_details.length > 0) {
  //       setApiData(result.org_details[0]); // Set the first item as apiData
  //     } else {
  //       setError("Organization details not found");
  //     }
  //   } catch (error) {
  //     setError(error.message);
  //   }
  // };
  
  const [organizationId, setOrganizationId] = useState(null);

  useEffect(() => {
    const getOrganizationId = async () => {
      try {
        const id = await AsyncStorage.getItem('selectedOrganizationId');
        if (id) setOrganizationId(id);
      } catch (error) {
        console.error('Error retrieving organization ID:', error);
      }
    };

    getOrganizationId();
  }, []);
  console.log(organizationId)


  const fetchData = async () => {
    const orgid = global.joinedOrgId;
    if (!orgid) {
        console.error("orgid is undefined");
        return;
    }

    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=4gvgmd11actjaqnip3sah1u965");

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
    };

    try {
        const response = await fetch(
            `https://fisdemoprojects.com/volmanNew/api/get_single_organization.php?organization_id=${orgid}`,
            requestOptions
        );

        if (!response.ok) {
            console.error(`Network response was not ok. Status: ${response.status}, Text: ${response.statusText}`);
            throw new Error("Network response was not ok");
        }

        const result = await response.json();
        console.log("join_aboutevents:", result);

        if (result && result.organization) { // Check for result.organization
            const orgDetails = result.organization; // Get the organization object
            setTitle(orgDetails.Title);
            setDescription(orgDetails.Description);
            // Assuming you want to display the total serving hours as members
            setMembers(result.total_serving_hours);
        } else {
            console.error("organization is missing or empty");
        }
    } catch (error) {
        console.error("Fetch error:", error);
        setError(error.message);
    }
};
  useEffect(() => {
    fetchData();
  }, []);

  if (error) {
    return <Text style={{ color: 'red' }}>{error}</Text>;
  }

  if (!apiData) {
    return <Text>Loading...</Text>;
  }

  return (
    // <View
    //   style={{
    //     flex: 1,
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //   }}>
    //   <View
    //     style={{
    //       backgroundColor: '#FFF',
    //       borderRadius: 15,
    //       height: '29%',
    //       width: '80%',
    //       marginBottom: 240,
    //       elevation: 6,
    //       justifyContent: 'center',
    //       alignItems: 'center',
    //     }}>
    //     <Text style={{color: 'grey', fontSize: 17}}>
    //       There are currently no campaigns.
    //     </Text>
    //     <Text style={{color: color.darkBlue, fontSize: 15}}>
    //       Please check back later
    //     </Text>
    //   </View>
    // </View>

    <View
    style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    }}>
    <View
      style={{
        backgroundColor: '#FFF',
        borderRadius: 15,
        height: '59%',
        width: '80%',
        marginBottom: 70,
        elevation: 6,
      }}>
        <View
        style={{flexDirection:'row',justifyContent:'space-between'}}
        >
<Text
        style={{
          color: color.darkBlue,
          fontSize: 16,
          padding: 15,
          fontWeight: 'bold',
        }}>
            {/* <Text>{orgid}</Text> */}
        {title}
      </Text>


      {/* <View
      style={{flexDirection:'row'}}
      >
         <Text
        style={{
          color: color.darkBlue,
          fontSize: 16,
          padding: 15,
          fontWeight: 'bold',
        }}>
       {members}
      </Text>
      <Icon
            name="user-check"
            
            size={22}
            color={color.darkBlue}
            style={{marginTop:10,marginRight:5}}
          />
      </View> */}

      
        </View>
    

      <View
      style={{flexDirection:'row',marginLeft:12}}
      >
<Ionicons
name='call-sharp'
size={20}
color={color.darkBlue}

/>
<Text
style={{color:'black',marginLeft:5}}
>{phone}

</Text>
      </View>

      <View
      style={{flexDirection:'row',marginLeft:12}}
      >
<Ionicons
name='location-sharp'
size={20}
color={color.black}

/>
<Text
style={{color:'black',marginLeft:10}}
>
  {address}
</Text>
      </View>

      <View
      style={{flexDirection:'row',marginLeft:12}}
      >
<Icon
name='envelope'
size={20}
color={color.darkBlue}

/>
<Text
style={{color:'black',marginLeft:10}}
>
  {email}
</Text>
      </View>
     
       {/*getdirection*/}
      {/* <TouchableOpacity
      // onPress={() => {
      //   toggleModal();
      // }}

      style={{
        alignItems: 'center', justifyContent: 'center',

        marginTop: '5%',
        marginLeft: '20%', marginRight: 14, width: "59%", height: 50, backgroundColor: '#1d224f', borderRadius: 10, flexDirection: 'row'

      }}>
     
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
       Get Direction
      </Text>


    </TouchableOpacity> */}
      
    </View>


    <Modal
      transparent={true}
      isVisible={isModalVisible}
      //style={styles.modalContainer}
      >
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
            toggleModal(false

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
};

export default Joincontactscreen;
