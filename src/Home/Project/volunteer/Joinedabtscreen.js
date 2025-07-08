import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useState, useEffect } from 'react';
import color from '../../../Assets/colors/colors';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import Entypo from 'react-native-vector-icons/Entypo'
// import { useNavigation } from '@react-navigation/native'; 
const Joinabtscreen = () => {
  useNavigation();
    const [isModalVisible, setModalVisible] = useState(false);
    const navigation = useNavigation();
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    const [apiData, setApiData] = useState(null);
    const isfocused = useIsFocused();
    const [error, setError] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [members, setMembers] = useState(0);
    const [message, setmessage] = useState([]);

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

    const Leaveevent = async () => {
        console.log(global.userid, 'global.userid');
        console.log(global.joinedOrgId, 'global.joinedOrgId');
        const requestOptions = {
            method: "POST",
            redirect: "follow"
        };

        try {
            const response = await fetch(
                `https://fisdemoprojects.com/volmanNew/api/leave-org.php?user_id=${global.userid}&org_id=${global.joinedOrgId}`,
                requestOptions
            );

            if (!response.ok) {
                console.error(`Leave event failed. Status: ${response.status}, Text: ${response.statusText}`);
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result = await response.json();
            setmessage(result.message);
            console.log("Leave event result:", result);

        } catch (error) {
            console.error("Leave event error:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [isfocused]);

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.title}>{title}</Text>
                </View>

                <Text style={styles.description}>{description}</Text>

                <TouchableOpacity
                    onPress={() => {
                        toggleModal();
                        
                    }}
                    style={styles.leaveButton}
                >
                    <Text style={styles.leaveButtonText}>Leave</Text>
                </TouchableOpacity>
            </View>

            <Modal
                       transparent={true}
                       isVisible={isModalVisible}
                       style={styles.modalContainer}>
                       <View
                         style={{backgroundColor: 'white', height: '34%', borderRadius: 10}}>
                         <View
                           style={{
                             width:'100%',
                             height:'30%',
                             backgroundColor:color.linTopClr,
                             flexDirection:'row',
                             justifyContent:'space-between',
                             alignItems:'center',
                             borderTopLeftRadius: 10,
                 borderTopRightRadius: 10,
                           }}>
                             <View></View>
                             <Text style={{fontSize:20, fontWeight:'bold', color:color.white}}>{title}</Text>
                             <View style={{margin:10}}>
                           <Entypo name='cross' size={25} color={color.white} onPress={() => {
                             setModalVisible(false);
                           }}/>
                           </View>
                         </View>
             
                       
                         <View
                           style={{
                             // flexDirection: 'row',
                             marginTop: 20,
                             alignItems: 'center',
                             justifyContent: 'center',
                           }}>
                          
                           
                           <Text style={{color:color.darkBlue, textAlign:'center', fontSize:20}}>Are you sure you want to leave {'\n'} {title}?</Text>
                           {/* <Text style={{fontSize:22, color:color.darkBlue, fontWeight:'bold', marginVertical:20}}>Thank You for your submission</Text> */}
                         </View>
                         <View style={{}}>
                         <View
                           style={{
                             alignItems: 'center',
                             justifyContent: 'center',
                             flexDirection:'row',
                             paddingHorizontal:20,
                             marginVertical:15
                           }}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={() => {
                             setModalVisible(false);
                             Leaveevent();
                            }}>
                                   <Text style={styles.loginText}>Yes, I am sure</Text>
                               </TouchableOpacity>
                         
                         
                            <TouchableOpacity style={styles.loginBtn} onPress={() => {
                             setModalVisible(false);
                            }}>
                                   <Text style={styles.loginText}>Cancel</Text>
                               </TouchableOpacity>
                         </View>
                         </View>
                         <View style={{marginBottom: '5%'}} />
                       </View>
                     </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 15,
        height: '79%',
        width: '80%',
        marginBottom: 70,
        elevation: 6,
        padding: 15,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    title: {
        color: color.darkBlue,
        fontSize: 16,
        fontWeight: 'bold',
    },
    description: {
        color: 'black',
        fontSize: 16,
        marginBottom: 20,
    },
    leaveButton: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '5%',
        marginLeft: '20%',
        marginRight: 14,
        width: "59%",
        height: 50,
        backgroundColor: 'red',
        borderRadius: 10,
        flexDirection: 'row',
    },
    leaveButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginLeft: 10,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalIconContainer: {
        zIndex: 1,
    },
    modalContent: {
        backgroundColor: 'white',
        height: '35%',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '-12%',
        padding: 20,
    },
    modalMessage: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1d224f',
        marginBottom: 20,
        textAlign: 'center',
    },
    modalButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: "35%",
        height: 50,
        backgroundColor: '#1d224f',
        borderRadius: 10,
        marginTop: 10,
    },
    modalButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
    },
    loginText: {
      fontSize: 16,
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
      width: '50%',
      marginVertical:5,
      marginHorizontal:5
    },
    cancelBtn: {
      paddingHorizontal: 20,
      backgroundColor: color.red,
      paddingVertical: 15,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 6,
      width: '50%',
      
    },
});

export default Joinabtscreen;