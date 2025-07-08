import {StyleSheet, Text, View, Dimensions, ScrollView} from 'react-native';
import React from 'react';

import color from '../../../Assets/colors/colors';

import Header from '../../../Component/Header';
const orgEventdetails = ({route}) => {
    const {eventDescription} = route.params;
  const {width, height} = Dimensions.get('window');
  return (
    <>
      <Header Text="Detail" />
      <ScrollView style={styles.container}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            width: width,
          }}>
          <View style={styles.card}>
            {/* <Text style={styles.innerText}>Terms & Conditions</Text> */}
            <Text style={styles.cardText}>
        
        {eventDescription}
            </Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default orgEventdetails;

const styles = StyleSheet.create({
  footer01: {
    width: '100%',
    textAlign: 'center',
    flex: 1,
    justifyContent: 'center',
    fontSize: 17,
    fontFamily: 'Segoe UI, Regular',
  },
  innerText: {
    color: color.btnColor,
    fontSize: 18,
    lineHeight: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 8,
  },

  container: {
    backgroundColor: color.bodyColor,
  },
  cardText: {
    color: color.default,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'justify',
  },

  card: {
    backgroundColor: 'transparent',
    width: '90%',
    borderRadius: 10,
    elevation: 0,
    borderTopEndRadius: 10,
    marginTop: 25,
    paddingHorizontal: 12,

    paddingVertical: 10,
  },
});
