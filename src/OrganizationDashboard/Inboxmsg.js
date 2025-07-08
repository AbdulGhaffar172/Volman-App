import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';

import React, {useEffect, useState} from 'react';
import Header from '../Component/Header';
import EventHeaderwithsearch from '../Component/EventHeaderWithSearch';
import CertificateRequestHeader from '../Component/CertificateRequestHeader';
import { Icons } from '../Component/Icons';
import Icon from 'react-native-vector-icons/MaterialIcons';
import phoneicon from 'react-native-vector-icons/Entypo';
import color from '../Assets/colors/colors';
import {useNavigation} from '@react-navigation/native';
import Inboxmsgheader from '../Component/InboxMsgHeader';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import firestore from '@react-native-firebase/firestore';
// import {firebase} from '@react-native-firebase/messaging';
import { firebase } from './Firebase';
import storage from '@react-native-firebase/storage';
import { launchCamera } from 'react-native-image-picker';
import {Bubble, GiftedChat, InputToolbar, Send} from 'react-native-gifted-chat';
import {useIsFocused,useRoute} from '@react-navigation/native';


const NewMessage = () => {
  const userId =  global.userid;
  const providerId = global.org_id;
  const route = useRoute();
  // const currentprovider = route.params?.currentuser;
  // global.providerid = currentprovider.id;
 // console.log(global.providerid, 'globalproviderid');
  const [messages, setMessages] = useState([]);
  const [imageData, setImageData] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [conversationId, setConversationId] = useState('');

  // useEffect(() => {
  //   const newConversationId = [userId, providerId].sort().join('_');
  //   setConversationId(newConversationId);
  //   const querySnapShot = firestore()
  //     .collection('chat')
  //     .doc(newConversationId)
  //     .collection('message')
  //     .orderBy('createdAt', 'desc');
  //   querySnapShot.onSnapshot(snapShot => {
  //     const allMessages = snapShot.docs.map(snap => {
  //       return {...snap.data(), createdAt: new Date()};
  //     });
  //     setMessages(allMessages);
  //   });
  // }, [userId, providerId, currentprovider]);

  useEffect(() => {
    const newConversationId = [userId, providerId].sort().join('_');
    setConversationId(newConversationId);
    const querySnapShot = firestore()
      .collection('chat')
      .doc(newConversationId)
      .collection('message')
      .orderBy('createdAt', 'desc');
    querySnapShot.onSnapshot(snapShot => {

      console.log('allMessages',allMessages);
      const allMessages = snapShot.docs.map(snap => {
        return {...snap.data(), createdAt: snap?.data()?.createdAt?.toDate()};
        // Use toDate() to convert Firestore timestamp to JavaScript Date object
      });
     
      setMessages(allMessages);
    });
  }, [userId, providerId,]);



  
  const onSend = messageArray => {
    //console.log('fsfsf');
    let myMsg = null;
    if (imageUrl !== '') {
      const msg = messageArray[0];
      myMsg = {
        ...msg,
        senderId: userId,
        receiverId: providerId,
        image: imageUrl,
      };
    } else {
      const msg = messageArray[0];
      myMsg = {
        ...msg,
        senderId: userId,
        receiverId: providerId,
        image: '',
      };
    }
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, myMsg),
    );
    firestore()
      .collection('chat')
      .doc(conversationId)

      .collection('message')
      .add({
        ...myMsg,
        createdAt:firestore.FieldValue.serverTimestamp(),
      });
    setImageUrl('');
    setImageData(null);
   // handleButtonPress();
  };
  const openCamera = async () => {
    const result = await launchCamera({mediaType: 'photo'});
    console.log(result);
    if (result.didCancel && result.didCancel == true) {
    } else {
      setImageData(result);
      uplaodImage(result);
    }
  };
  const uplaodImage = async imageData => {
    if (imageData && imageData.assets && imageData.assets.length > 0) {
      const blob = await fetch(imageData.assets[0].uri).then(response =>
        response.blob(),
      );
      const reference = storage().ref(
        'gs://voleman-35fb1.appspot.com',
      );
      try {
        await reference.put(blob);
        const url = await reference.getDownloadURL();
        console.log('url', url);
        setImageUrl(url);
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    } else {
      console.log('Invalid imageData');
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <GiftedChat
        alwaysShowSend
        isTyping={true}
        renderSend={props => {
          return (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: 60,
              }}>
              {imageUrl !== '' ? (
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: '#fff',
                    marginRight: 10,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      setImageUrl('');
                    }}>
                    <Icons.AntDesign
                      name="picture"
                      size={30}
                      color={color.default}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
              <TouchableOpacity
                style={{marginRight: 20}}
                onPress={() => {
                  openCamera();
                }}>
                <Icons.AntDesign
                  name="camera"
                  size={30}
                  color={color.default}
                />
              </TouchableOpacity>
              <Send {...props} containerStyle={{justifyContent: 'center'}}>
                <Icons.FontAwesome
                  name="send"
                  size={20}
                  color={color.lightGray}
                  style={{
                    marginLeft: 7,
                    marginRight: 13,
                    backgroundColor: color.default,
                    color: color.white,
                    paddingVertical: 10,
                    paddingHorizontal: 10,
                    borderRadius: 6,
                    marginBottom: 5,
                  }}
                />
              </Send>
            </View>
          );
        }}
        messages={messages}
        onSend={messages => onSend(messages)}
      
        user={{
          _id: userId,
        }}
        renderInputToolbar={props => {
          {
            return (
              <InputToolbar
                {...props}
                containerStyle={{
                  borderRadius: 15,

                  backgroundColor: '#e4e4e4',
                }}
              />
            );
          }
        }}
        renderBubble={props => {
          return (
            <Bubble
              {...props}
              wrapperStyle={{
                right: {
                  backgroundColor: color.default,
                },
              }}
            />
          );
        }}
      />
    </View>
  );
};
const Inboxmsg = () => {
  const [data, setData] = useState();
  const navigation = useNavigation();

  return (
    <View style={{flex: 1}}>
      <Inboxmsgheader />
<NewMessage/>
      {/* <View
        style={{
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 20,
          flexDirection: 'row',
          width: '80%',
          marginLeft: 40,
        }}>
    
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <MaterialCommunityIcons
            name="calendar-range"
            size={30}
            color={color.linTopClr}
          />
          <Text style={{color: '#1d224f', marginLeft: 4}}>05-11-2023</Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <MaterialCommunityIcons
            name="clock"
            size={30}
            color={color.linTopClr}
          />
          <Text style={{color: '#1d224f', marginLeft: 4}}>2:00PM </Text>
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          marginLeft: 40,
          marginTop: 20,
          alignItems: 'center',
        }}>
        <MaterialCommunityIcons
          name="email"
          size={30}
          color={color.linTopClr}
        />
        <Text style={{color: '#1d224f', marginLeft: 4}}>Nouman@gmail.com</Text>
      </View>

      <View
        style={{
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 20,
          marginLeft:15,marginRight:14,width:"90%"
          
        }}>
        <Text style={{fontSize: 20, fontWeight: 'bold', color: 'darkblue'}}>
          Subject
        </Text>

        <Text style={{fontSize: 18, marginTop: 12,}}>
        Do you want to address a text to your email address? You can send a text to any email address by entering the email address into the "To" field in which you'd normally add a contact's name or number. This wikiHow article teaches you how to send a text message from your iPhone or Android phone to an email address.Do you want to address a text to your email
address? You can send a text to any email address by entering the email address into the "To" field in which you'd normally add a contact's name or number. This wikiHow article teaches you how to send a text message from your iPhone or Android phone to an email address.        </Text>
      </View>


      <View
        style={{
          alignItems: 'center',justifyContent:'center',
          
          marginTop: 60,
          marginLeft:115,marginRight:14,width:"40%",height:50,backgroundColor:'#1d224f',borderRadius:10,flexDirection:'row'
          
        }}>
          <MaterialCommunityIcons
          name='arrow-left-top-bold'
          size={30}
          color='white'
          />
        <Text style={{fontSize: 20, fontWeight: 'bold', color: 'white',marginLeft:10}}>
          Reply
        </Text>

       
      </View> */}




    </View>
  );
};
const styles = StyleSheet.create({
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
});

export default Inboxmsg;
