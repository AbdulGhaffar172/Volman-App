import {
  StyleSheet,
  View,
  ScrollView,
  Dimensions,
  TextInput,
  TouchableOpacity,
  Image,Text
} from 'react-native';
import React, {useState} from 'react';
import Box1 from '../../Component/Box1';
import TopTab from '../../Navigation/TopTab';
import Icon from 'react-native-vector-icons/MaterialIcons';
import HomeStacktopview from '../../Component/HomeStacktopview';
import OrgnInfo from '../../Navigation/OrgnInfo';
import {DrawerActions} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/native';
import TagsInput from '../../Component/input/TagsInput';
import Icon3 from 'react-native-vector-icons/Entypo';
import color from '../../Assets/colors/colors';
import EventHeaderwithsearch from '../../Component/EventHeaderWithSearch';
import MainVolTab from '../Project/volunteer/vulunteereventstoptab';
import Voleventcard from '../../Component/Volenter/volevevntcard';
const Voleventstab = props => {
  const {width, height} = Dimensions.get('window');
  const navigation = useNavigation();
  const [search, setSearch] = useState(false);

  return (
    <View style={{width: width, flex: 1}}>
      {/* {search === false ? (
          <HomeStacktopview
            onPress={() => {
              navigation.openDrawer();
            }}
            onPressnotification={() => {
              props.navigation.navigate('notification');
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
              style={{fontSize: 15, marginHorizontal: 10, flex: 1}}
            />
  
            <TouchableOpacity
              onPress={() => {
                setSearch(false);
              }}>
              <Icon3 name={'cross'} size={25} color={color.btnColor}></Icon3>
            </TouchableOpacity>
          </View>
        )} */}
      {/* <EventHeaderwithsearch
        onPress={() => {
          navigation.openDrawer();
        }}
        onPressnotification={() => {
          navigation.navigate('notification');
        }}
      /> */}

          <Voleventcard/>
      {/* <MainVolTab /> */}

      {/* <View style={[styles.container, props.stylecontainer]}>
        <View style={styles.card}>
          <View style={styles.contentImg}>
            <Image
              style={styles.imgStyle}
              source={{
                uri: global.imagePath + props.image,
              }}
            />
          </View>
          <View style={styles.contentContainer}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.textheading}>{props.title}</Text>
              <View style={{flexDirection: 'row'}}>
                <Icon name="person" size={20} style={styles.iconStyle} />
                <Text style={{fontWeight: 'bold'}}>10</Text>
              </View>
            </View>
            <View style={{flexDirection: 'row', paddingTop: 18}}>
              <Icon name="location-on" size={20} style={styles.iconStyle} />
              <Text style={{fontSize: 17}}>Rawalpindi</Text>
            </View>

            <Text style={styles.contentStyle}>{props.description}</Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '98%',
                marginTop: '5%',
              }}>
              <View style={styles.iconCont}>
                <Icon
                  name="calendar-today"
                  size={19}
                  style={styles.iconStyle}
                />
                <Text style={styles.iconText}>das</Text>
              </View>

              <View style={styles.iconCont}>
                <Icon name="watch-later" size={19} style={styles.iconStyle} />
                <Text style={styles.iconText}>as</Text>
              </View>
            </View>

            <View style={styles.iconCont}>
              <Icon name="location-on" size={17} style={styles.iconStyle} />
              <Text style={styles.iconText}>{props.adress}</Text>
            </View>
          </View>
        </View>
      </View> */}
    </View>
  );
};

export default Voleventstab;

const styles = StyleSheet.create({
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
  card: {
    flex: 1,
    height: 120,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 5,
    paddingLeft: 5,
    paddingRight: 15,
    elevation: 0,
  },

  contentIcon: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  imgStyle: {
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
    height: '100%',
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
