import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Image,

  TextInput,
  TouchableOpacity,
  Dimensions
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
import { ScrollView } from 'native-base';

const VolunteerDatasssssssss = ({ item }) => {
  const navigation = useNavigation();

  return (
    <View
      style={Styles.maincard}>

      <View style={Styles.innerCard}>

        <View style={{}}>
          <Entypo
            name='circle-with-cross'
            size={25}
            color={color.btnColor}

          />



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



            <View style={{ flexDirection: 'row', alignItems: 'center', width: 150, marginLeft: 7 }}>
              {item.event_date && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 4 }}>
                  <Entypo name="calendar" size={10} style={{ color: color.btnColor}} />
                  <Text style={Styles.Text}>{item.event_date}</Text>
                </View>
              )}

              {item.event_end_date && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 5, }}>
                  <Entypo name="calendar" size={10} style={{ color: color.btnColor}} />
                  <Text style={Styles.Text}>{item.event_end_date}</Text>
                </View>
              )}
            </View>


            <View
              style={{ marginTop: 10, width: '65%', height: 30, backgroundColor: 'white', borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderColor: 'lightblue', borderWidth: 2 }}
            >
              {/* <TouchableOpacity onPress={() => navigation.navigate('GenerateCertificate')}> */}
              <TouchableOpacity onPress={() => {
                    global.volcert =item.first_name;
                    global.total_hours = item.total_hours;
                    global.regid = item.req_id;
                    navigation.navigate('GenerateCertificate');
                  }}>
             
                <Text
                  style={{ fontWeight: 'bold', fontSize: 14, color: 'black' }}
                >
                  Generate
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </View>

    </View>
  );
};
const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - 30) / 2;

const Volunteercertificaterequest = () => {
  const navigation = useNavigation();
  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const [open, setOpen] = useState(false);
  const isFocused = useIsFocused();
  const [data, setData] = useState([]);
  const [isloading, setisLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');


  const GetVoulnteer = () => {
    setisLoading(true);
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=f3odp7jbilfq0205c2il2hju8e");

    const formdata = new FormData();
    formdata.append("org_id", global.org_id);

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: formdata,
      redirect: "follow"
    };


    fetch(`https://fisdemoprojects.com/volmanNew/api/get_certificate.php`, requestOptions)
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
  console.log(data, 'datadata')
  useEffect(() => {
    GetVoulnteer();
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
      <TextInput
        style={{ height: 40, borderColor: 'gray', color: "black", borderWidth: 1, margin: 10, paddingHorizontal: 10, borderRadius: 20, backgroundColor: 'white' }}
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
        <ScrollView>
          <View style={{ paddingHorizontal: 10 }}>
            {filteredData.reduce((rows, item, index) => {
              if (index % 2 === 0) {
                rows.push([item, filteredData[index + 1]]);
              }
              return rows;
            }, []).map((row, rowIndex) => (
              <View key={rowIndex} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, flexWrap: 'wrap' }}>
                {/* First Card */}
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={Styles.maincard}
                  onPress={() => {
                    global.volcert = row[0].first_name;
                    global.total_hours = row[0].total_hours;
                    global.regid = row[0].req_id;
                    navigation.navigate('GenerateCertificate', { item: row[0] });
                  }}
                >
                  <VolunteerDatasssssssss item={row[0]} />
                </TouchableOpacity>

                {/* Second Card (If Available) */}
                {row[1] ? (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[Styles.maincard]}
                    onPress={() => {
                      global.volcert = row[1].first_name;
                      global.total_hours = row[1].total_hours;
                      global.regid = row[1].req_id;
                      navigation.navigate('GenerateCertificate', { item: row[1] });
                    }}
                  >
                    <VolunteerDatasssssssss item={row[1]} />
                  </TouchableOpacity>
                ) : (
                  <View style={{ width: '45%' }} />
                )}
              </View>
            ))}
          </View>
        </ScrollView>


      )}
    </View>
  );
};

export default Volunteercertificaterequest;
const Styles = StyleSheet.create({
  maincard: {
    width: '50%',
    flex: 1,
    flexDirection: 'row',
    // pointerEvents: 'box-none',
    backgroundColor: 'white',
    // backgroundColor: '#F5F5F5',
    margin: 2,
    borderRadius: 10,
    elevation: 3,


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
  Text: { fontSize: 10, paddingLeft: 5, color: 'black' , textAlign:'center'},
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
