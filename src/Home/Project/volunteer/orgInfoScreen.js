import {View, Text,TouchableOpacity} from 'react-native';
import React from 'react';
import color from '../../../Assets/colors/colors';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useState,useEffect } from 'react';
import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign'
import {useIsFocused} from '@react-navigation/native';
import { Title } from 'react-native-paper';
import { useSafeArea } from 'native-base';


const OrgInfoScreen = () => {
  const [isModalVisible, setModalVisible] = useState(false);
  const orgId = global.selectedOrgId;
// // Use orgId as needed
console.log(orgId,'orgining')
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const [apiData, setApiData] = useState(null); // State to store API data
  const isfocused = useIsFocused();
  const [error, setError] = useState(null); // State to store any error
  const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [members, setMembers] = useState(0);
const [message,setmessage] = useState([]);

const fetchData = async () => {
  const myHeaders = new Headers();
  myHeaders.append("Cookie", "PHPSESSID=4gvgmd11actjaqnip3sah1u965");

  const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
  };

  try {
      const response = await fetch(
          `https://fisdemoprojects.com/volmanNew/api/get_single_organization.php?organization_id=${global.selectedOrgId}`,
          requestOptions
      );

      if (!response.ok) {
          throw new Error("Network response was not ok");
      }

      const result = await response.json();
      console.log("org_events:", result);

      if (result.organization) { // Check if organization exists
          const orgDetails = result.organization;
          setTitle(orgDetails.Title);
          setDescription(orgDetails.Description); // Use Description instead of description
          setMembers(result.total_serving_hours); // Use total_serving_hours
      } else {
          setTitle("Organization Details Not Found");
          setDescription("No details available for this organization.");
          setMembers(0);
      }

  } catch (error) {
      console.error("Fetch error:", error);
      setError(error.message);
  }
};


  const Joinevent = async () => {
    const requestOptions = {
      method: "POST",
      redirect: "follow"
    };
  
    try {
      const response = await fetch(
        `https://fisdemoprojects.com/volmanNew/api/membership/join-request/org/${global.selectedOrgId}/user/${global.userid}`,
        requestOptions
      );
  
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
  
      const result = await response.json();
      setmessage(result.message)
      
    } catch (error) {
      console.error("Error:", error);
    }
  };
  

  useEffect(() => {
    fetchData();
  }, [isfocused]);
  
  return (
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
          height: '79%',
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
            {/* Title */}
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
              style={{marginTop:10,marginRight:15}}
            />
        </View> */}
          </View>
      


        <Text style={{color: 'black', padding: 10, fontSize: 16}}>
           {/* description */}
          {description}
          {/* HOPE farm is a long-tem Leadership Decelopment program that guides at-
          risk boys, without the benift of a male role modle that is positive in
          their homes, from the time they are almost 5-7 years old until high
          school, and beyond. Since 1989, you have helped us serve hundrends of
          at-risk boys and moms in Forth Worth, breaking the cycle of fatherless
          families... There is Still Work to be done! */}
        </Text>

        <TouchableOpacity
        onPress={() => {
          toggleModal();
          Joinevent();
        }}

        style={{
          alignItems: 'center', justifyContent: 'center',

          marginTop: '5%',
          marginLeft: '20%', marginRight: 14, width: "59%", height: 50, backgroundColor: '#1d224f', borderRadius: 10, flexDirection: 'row'

        }}>
       
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>
          Join Organization
        </Text>


      </TouchableOpacity>
        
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
             {message}
            </Text>
          

          

          <TouchableOpacity
            onPress={() => {
              toggleModal(false

              );
            }}

            style={{
              alignItems: 'center', justifyContent: 'center',


              width: "35%", height: 50, backgroundColor: '#1d224f', borderRadius: 10,marginTop:10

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

export default OrgInfoScreen;
