import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import color from '../Assets/colors/colors';
import LinearGradient from 'react-native-linear-gradient';
import normalize from 'react-native-normalize';
import Modal from 'react-native-modal';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
const EventHeaderwithsearchtwo = ({ placeholder, onSearch, onFilter,onPress ,iconName,onPressnotification}) => {
  const [searchText, setSearchText] = useState('');
  const [selectedOption, setSelectedOption] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isStartDatePickerOpen, setIsStartDatePickerOpen] = useState(false);
  const [isEndDatePickerOpen, setIsEndDatePickerOpen] = useState(false);
    const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);

  const [date1, setDate1] = useState(new Date());
  const [open1, setOpen1] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');

  const handleSearch = (text) => {
    setSearchText(text);
    onSearch(text); // Pass search text to the parent
  };

  const handleFilter = () => {
      // Validate date range
      setModalVisible(false);
      if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
        Alert.alert('Invalid Date Range', 'Start date cannot be after end date.');
        return;
      }
    // console.log("Selected Filters:");
    // console.log("Search Text:", searchText);
    // console.log("Selected Option:", selectedOption);
    // console.log("Start Date:", startDate);
    // console.log("End Date:", endDate);

    onFilter({ searchText, selectedOption, startDate, endDate }); // Pass filters to the parent
   

  };

  return (
    <View>
   <LinearGradient
        colors={[color.linTopClr, color.linMidClr, color.linBotClr]}
        style={styles.linearGradientStyle}>
        <TouchableOpacity onPress={onPress}>
          <MaterialCommunityIcons name={iconName || "sort-variant"} size={30} color={color.white} />
        </TouchableOpacity>
      {/* Search Input */}

             <View style={{ justifyContent: 'center', marginLeft: '8%' }}>
           {/* <View style={styles.searchContainer}>
           <Icon
              name="search"
              style={styles.notIcon}
              size={25}
              color={color.gray}
            />
            <TextInput
            style={{color:'black'}}
        placeholder={placeholder || 'Search...      '}
        placeholderTextColor='black'
        value={searchText}
        onChangeText={handleSearch}
      />
         <TouchableOpacity onPress={toggleModal}>
              <LinearGradient
                colors={['#2E6875', '#1C1C4C']}
                style={styles.linearGradientStyle2}>
                <FontAwesome5
                  name="sliders-h"
                  style={styles.notIcon}
                  size={25}
                  color={color.white}
                />
              </LinearGradient>
            </TouchableOpacity>
</View> */}

</View>
         <View style={styles.rightCont}>
           <TouchableOpacity onPress={onPressnotification}>
          <Icon
              name="notifications"
              style={styles.notIcon}
              size={25}
              color={color.white}
            />
          </TouchableOpacity>
        </View>

     
           <Modal
  transparent={true}
  isVisible={isModalVisible}
  style={styles.modalContainer}>
  <View style={styles.modalContent}>
    <Text style={styles.modalTitle}>Date Range:</Text>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <View style={styles.datePickersRow}>
        <View style={styles.from}>

        <View style={styles.dateContainer}>
  <TouchableOpacity 
  style={styles.datePickerButton}
  onPress={() => setIsStartDatePickerOpen(true)}>
    <Text style={styles.dateText}>
      {startDate
        ? typeof startDate === 'string'
          ? startDate // Display the string as is
          : startDate.toISOString().split('T')[0] // Format if it's a Date object
        : 'Select Start Date'}
    </Text>
  </TouchableOpacity>

  <TouchableOpacity 
  style={styles.datePickerButton}
  
  onPress={() => setIsEndDatePickerOpen(true)}>
    <Text style={styles.dateText}>
      {endDate
        ? typeof endDate === 'string'
          ? endDate // Display the string as is
          : endDate.toISOString().split('T')[0] // Format if it's a Date object
        : 'Select End Date'}
    </Text>
  </TouchableOpacity>
</View>
<DatePicker
  modal
  open={isStartDatePickerOpen}
  date={startDate ? new Date(startDate) : new Date()} // Convert `startDate` back to Date if it exists
  onConfirm={(date) => {
    const formattedDate = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    setStartDate(formattedDate); // Save formatted date
    setIsStartDatePickerOpen(false);
  }}
  onCancel={() => setIsStartDatePickerOpen(false)}
/>

<DatePicker
  modal
  open={isEndDatePickerOpen}
  date={endDate ? new Date(endDate) : new Date()} // Convert `endDate` back to Date if it exists
  onConfirm={(date) => {
    const formattedDate = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    setEndDate(formattedDate); // Save formatted date
    setIsEndDatePickerOpen(false);
  }}
  onCancel={() => setIsEndDatePickerOpen(false)}
/>

  {/* Dropdown */}
  <Text style={styles.modalTitle}>Event Type:</Text>
  <Picker
        selectedValue={selectedOption}
        style={styles.picker}
        dropdownIconColor="#333"
        onValueChange={(itemValue) => setSelectedOption(itemValue)}>
        <Picker.Item label="Active" value="Active" />
        <Picker.Item label="Planned" value="Planned" />
        <Picker.Item label="Cancelled" value="Cancelled" />
        <Picker.Item label="Completted" value="Completed" />
      </Picker>

      {/* Apply Filter Button */}
      <TouchableOpacity style={styles.filterButton} onPress={handleFilter}
  
      >
        <Text style={styles.filterButtonText}>Apply Filter</Text>
      </TouchableOpacity>
      

</View>
</View>
</View>
</View>
</Modal>
      {/* Date Pickers */}
   


      {/* <View style={styles.dateContainer}>
  <TouchableOpacity onPress={() => setIsStartDatePickerOpen(true)}>
    <Text style={styles.dateText}>
      {startDate
        ? typeof startDate === 'string'
          ? startDate // Display the string as is
          : startDate.toISOString().split('T')[0] // Format if it's a Date object
        : 'Select Start Date'}
    </Text>
  </TouchableOpacity>

  <TouchableOpacity onPress={() => setIsEndDatePickerOpen(true)}>
    <Text style={styles.dateText}>
      {endDate
        ? typeof endDate === 'string'
          ? endDate // Display the string as is
          : endDate.toISOString().split('T')[0] // Format if it's a Date object
        : 'Select End Date'}
    </Text>
  </TouchableOpacity>
</View> */}


      {/* <DatePicker
  modal
  open={isStartDatePickerOpen}
  date={startDate ? new Date(startDate) : new Date()} // Convert `startDate` back to Date if it exists
  onConfirm={(date) => {
    const formattedDate = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    setStartDate(formattedDate); // Save formatted date
    setIsStartDatePickerOpen(false);
  }}
  onCancel={() => setIsStartDatePickerOpen(false)}
/>

<DatePicker
  modal
  open={isEndDatePickerOpen}
  date={endDate ? new Date(endDate) : new Date()} // Convert `endDate` back to Date if it exists
  onConfirm={(date) => {
    const formattedDate = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    setEndDate(formattedDate); // Save formatted date
    setIsEndDatePickerOpen(false);
  }}
  onCancel={() => setIsEndDatePickerOpen(false)}
/> */}


      {/* Dropdown */}
      {/* <Picker
        selectedValue={selectedOption}
        style={styles.picker}
        dropdownIconColor="#333"
        onValueChange={(itemValue) => setSelectedOption(itemValue)}>
        <Picker.Item label="Active" value="Active" />
        <Picker.Item label="Planned" value="Planned" />
        <Picker.Item label="Cancelled" value="Cancelled" />
        <Picker.Item label="Completted" value="Completed" />
      </Picker> */}

      {/* Apply Filter Button */}
      {/* <TouchableOpacity style={styles.filterButton} onPress={handleFilter}>
        <Text style={styles.filterButtonText}>Apply Filter</Text>
      </TouchableOpacity> */}



      </LinearGradient>




    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#f8f9fa',
    padding: 10,
  },
  searchInput: {
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 5,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    color: 'black',
  },
  dateContainer: {
    flexDirection: 'row',
  
    marginBottom: 10,
    width:'100%',
    height:50,
   
  },
  dateText: {
    fontSize: 14,
    color: 'black',
  
    padding: 10,
  height:35,
    textAlign: 'center',
  
  },
  picker: {
    height: 50,
    width: '100%',
    marginBottom: 10,
  },
  filterButton: {
    backgroundColor: '#1d224f',
    padding: 10,
    borderRadius: 5,
    marginLeft:11,
    marginTop:35
    
  },
  filterButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
    linearGradientStyle: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: normalize(65),
    elevation: 0,
    paddingHorizontal: 12,
    zIndex: -60,
  },
  picker: {
    
    width: '96%',
    borderWidth:2,
    borderColor: 'black',
    borderRadius: 5,
    backgroundColor:'white',
    color:'black',
    elevation:10,
    marginLeft:11
  },
  
  linearGradientStyle2: {
    alignItems: 'center',
    elevation: 0,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    justifyContent: 'center',
   

  },
  searchContainer: {
    flexDirection: 'row',
    height: 50,
    width: '95%',
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 5,
  },
  rightCont: {
    flexDirection: 'row',
  },
  notIcon: {
    marginLeft: 1,
  },
  buttonContainer: {
    width: '80%',
    alignItems: 'center',
    marginTop: 20,
    marginLeft:25
  },
  loginBtn: {
    paddingHorizontal: 20,
    backgroundColor: color.purple,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    width: '50%',
  },
  loginText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: color.white,
  },
  datePickerButton: {
    height:50,
    padding: 10,
  
    backgroundColor:'white',
    elevation:10,
    marginLeft:11,
    width:'45%'
  },
  selectedDateText: {
    marginLeft: 10,
    color:'black'
  },
  modalContainer: {
    justifyContent: 'center',
    width:'90%'
    
  },
  modalContent: {
    backgroundColor: 'white',
    height: '40%',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    color: color.purple,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  datePickersRow: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

});

export default EventHeaderwithsearchtwo;