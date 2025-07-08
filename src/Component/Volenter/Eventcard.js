import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const EventCard = ({
  title,
  location,
  time,
  date,
  status,
  statusColor,
  participantCount,
  image
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.contentImg}>
        <Image
          style={styles.imgStyle}
          source={image 
            ? { uri: `https://fisdemoprojects.com/volmanNew/public/Backend/images/${image}` } 
            : require('../../Assets/Final.png')
        }
        
        />
      </View>
      <View style={styles.contentContainer}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={styles.textheading}>{title}</Text>
          <View style={{flexDirection: 'row'}}>
            <Icon name="person" size={20} style={styles.iconStyle} />
            <Text style={{fontWeight: 'bold', color: 'black'}}>
              {participantCount}
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            paddingTop: 18,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
          <Icon name="location-on" size={18} style={styles.iconStyle} />
          <Text style={{fontSize: 15, color: 'black'}}>
            {location
              ? location.length > 10
                ? `${location.substring(0, 10)}..`
                : location
              : 'No available'}
          </Text>
          </View>
          <View style={{flexDirection:'row', alignItems:'center'}} >
          <Icon name="watch-later" size={18} style={styles.iconStyle} />
          <Text style={styles.iconText}>{time}</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '98%',
            marginTop: '5%',
            alignItems:'center'
          }}>
          <View style={styles.iconCont}>
            <Icon name="calendar-today" size={19} style={styles.iconStyle} />
            <Text style={styles.iconText}>{date}</Text>
          </View>
          <View
            style={[styles.statusContainer, {backgroundColor: statusColor}]}>
            <Text style={styles.statusText}>{status}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '95%',
      height: 120,
      flexDirection: 'row',
      backgroundColor: '#fff',
      borderRadius: 10,
      paddingVertical: 5,
      paddingLeft: 1,
      paddingRight: 15,
      elevation: 4,
      marginLeft: 8,
      marginTop: 12,
  },
  imgStyle: {
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
    height: '95%',
    width: '100%',
  },
  contentImg: {
    width: '35%',
    justifyContent: 'flex-start',
  },
  contentContainer: {
    width: '64%',
    marginLeft: '3%',
  },
  textheading: {
    color: '#272071',
    fontSize: 17,
    fontWeight: 'bold',
  },
  iconCont: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  iconText: {
    fontSize: 11,
    // paddingLeft: 5,
    color: '#333',
  },
  iconStyle: {
    color: '#333',
  },
  statusContainer: {
    width: '40%',
    height: '70%',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default EventCard;
