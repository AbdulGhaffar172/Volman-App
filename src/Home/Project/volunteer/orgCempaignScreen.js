import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import color from '../../../Assets/colors/colors';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OrgCempaignScreen = ({ route }) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [apiData, setApiData] = useState({});
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [members, setMembers] = useState(0);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const orgid = global.selectedOrgId;
  console.log(orgid, 'orgididid');

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const fetchData = async () => {
    const requestOptions = {
      method: "GET",
      headers: {
        "Cookie": "PHPSESSID=4gvgmd11actjaqnip3sah1u965"
      },
      redirect: "follow"
    };

    try {
      const response = await fetch(
        `https://fisdemoprojects.com/volmanNew/api/org-details/${orgid}`,
        requestOptions
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();
      console.log("org_events-contact:", result);

      // Ensure org_details exists and has at least one item
      if (result.org_details && result.org_details.length > 0) {
        const orgDetails = result.org_details[0];
        setTitle(orgDetails.title || '');
        setDescription(orgDetails.description || '');
        setMembers(orgDetails.members || 0);
        setPhone(orgDetails.phone || '');
        setEmail(orgDetails.email || '');
        setAddress(orgDetails.address || '');
      } else {
        setError("Organization details not found");
      }

    } catch (error) {
      console.error("Fetch error:", error);
      setError(error.message);
    }
  };

  useEffect(() => {
    if (orgid) {
      fetchData();
    }
  }, [orgid]);

  if (error) {
    return <Text style={{ color: 'red' }}>{error}</Text>;
  }

  if (!title) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ backgroundColor: '#FFF', borderRadius: 15, height: '59%', width: '80%', marginBottom: 70, elevation: 6 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: color.darkBlue, fontSize: 16, padding: 15, fontWeight: 'bold' }}>{title}</Text>
        </View>

        <View style={{ flexDirection: 'row', marginLeft: 12 }}>
          <Ionicons name='call-sharp' size={20} color={color.darkBlue} />
          <Text style={{ color: 'black', marginLeft: 5 }}>{phone}</Text>
        </View>

        <View style={{ flexDirection: 'row', marginLeft: 12 }}>
          <Ionicons name='location-sharp' size={20} color={color.black} />
          <Text style={{ color: 'black', marginLeft: 10 }}>{address}</Text>
        </View>

        <View style={{ flexDirection: 'row', marginLeft: 12 }}>
          <Icon name='envelope' size={20} color={color.darkBlue} />
          <Text style={{ color: 'black', marginLeft: 10 }}>{email}</Text>
        </View>
      </View>

      <Modal transparent={true} isVisible={isModalVisible}>
        <View zIndex={1} style={{ alignItems: 'center', justifyContent: 'center' }}>
          <AntDesign name='checkcircle' size={60} color='#1d224f' />
        </View>

        <View style={{ backgroundColor: 'white', height: '35%', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: '-12%' }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1d224f', marginLeft: 10 }}>Your request for a certificate has been</Text>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1d224f', marginLeft: 10, marginBottom: 20 }}>sent successfully</Text>

          <TouchableOpacity onPress={() => toggleModal()} style={{ alignItems: 'center', justifyContent: 'center', width: "35%", height: 50, backgroundColor: '#1d224f', borderRadius: 10 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginLeft: 10 }}>Ok</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default OrgCempaignScreen;
