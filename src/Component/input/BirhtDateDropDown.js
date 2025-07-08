import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import color from '../../Assets/colors/colors';
import Icon from 'react-native-vector-icons/MaterialIcons';
import SelectDropdown from 'react-native-select-dropdown';
import normalize from 'react-native-normalize';
import icons from '../../Assets/app_icon/icons';

const SelectDateDropdown = props => {
  const {mode = 'outlined'} = props;

  const days = Array.from({ length: 31 }, (_, i) => `${i + 1}`);
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const years = Array.from({ length: 21 }, (_, i) => `${2000 + i}`);

  return (
    <View style={styles.container}>
      <View style={styles.inputView}>
        <Image source={icons.calender} style={styles.imgStyle} />
        <SelectDropdown
          defaultButtonText="Month"
          data={months}
          buttonStyle={styles.dropdownBtnStyle}
          buttonTextStyle={styles.dropdownBtnTxtStyle}
          dropdownIconPosition={'right'}
          dropdownStyle={styles.dropdownDropdownStyle}
          rowStyle={styles.dropdownRowStyle}
          rowTextStyle={styles.dropdownRowTxtStyle}
          onSelect={props.onSelectMonth}
          renderDropdownIcon={isOpened => {
            return (
              <Icon
                name={isOpened ? 'arrow-drop-up' : 'arrow-drop-down'}
                color={color.default}
                size={18}
              />
            );
          }}
        />
      </View>
      <View style={styles.inputView}>
        <Image source={icons.calender} style={styles.imgStyle} />
        <SelectDropdown
          defaultButtonText="Date"
          data={days}
          buttonStyle={styles.dropdownBtnStyle}
          buttonTextStyle={styles.dropdownBtnTxtStyle}
          dropdownIconPosition={'right'}
          dropdownStyle={styles.dropdownDropdownStyle}
          rowStyle={styles.dropdownRowStyle}
          rowTextStyle={styles.dropdownRowTxtStyle}
          onSelect={props.onSelectDay}
          renderDropdownIcon={isOpened => {
            return (
              <Icon
                name={isOpened ? 'arrow-drop-up' : 'arrow-drop-down'}
                color={color.default}
                size={18}
              />
            );
          }}
        />
      </View>
      
      <View style={styles.inputView}>
        <Image source={icons.calender} style={styles.imgStyle} />
        <SelectDropdown
          defaultButtonText="Year"
          data={years}
          buttonStyle={styles.dropdownBtnStyle}
          buttonTextStyle={styles.dropdownBtnTxtStyle}
          dropdownIconPosition={'right'}
          dropdownStyle={styles.dropdownDropdownStyle}
          rowStyle={styles.dropdownRowStyle}
          rowTextStyle={styles.dropdownRowTxtStyle}
          onSelect={props.onSelectYear}
          renderDropdownIcon={isOpened => {
            return (
              <Icon
                name={isOpened ? 'arrow-drop-up' : 'arrow-drop-down'}
                color={color.default}
                size={18}
              />
            );
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imgStyle: {
    height: normalize(18),
    width: normalize(18),
  },
  inputView: {
    backgroundColor: color.white,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    elevation: 1,
    paddingHorizontal: 5,
    width: '30%',
  },
  dropdownBtnStyle: {
    width: '100%',
    height: 52,
    backgroundColor: color.white,
    borderRadius: 6,
  },
  dropdownBtnTxtStyle: {
    color: color.default,
    textAlign: 'left',
    fontSize: 15,
    lineHeight: 20,
  },
  dropdownDropdownStyle: {backgroundColor: color.default},
  dropdownRowStyle: {
    backgroundColor: color.white,
    borderBottomColor: color.default,
  },
  dropdownRowTxtStyle: {color: color.default, textAlign: 'left'},
});

export default SelectDateDropdown;
