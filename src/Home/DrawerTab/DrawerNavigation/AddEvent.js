import {
  View,
  Text,
  Dimensions,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ToastAndroid,
  PermissionsAndroid,
  Platform,
  Alert,
  TextInput,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';

import color from '../../../Assets/colors/colors';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
//import {Checkbox} from 'native-base';
import CountryCodeBorder from '../../../Component/CountryCodeBorder';
import normalize from 'react-native-normalize';
import Icon from 'react-native-vector-icons/Entypo';
import Header from '../../../Component/Header';
import {Formik} from 'formik';
import * as yup from 'yup';
const {width} = Dimensions.get('window');

import {launchImageLibrary} from 'react-native-image-picker';
import C_TextInput from '../../../Component/input/input';
import DatePicker from 'react-native-date-picker';
import DatePicker2 from 'react-native-date-picker';

import Geolocation from 'react-native-geolocation-service';
import {APIS} from '../../../Apiurls/Apis';
import StartTimeDropDownPicker from '../../../Component/input/StartTimeDropDownPicker';
import EndTimeDropDown from '../../../Component/input/EndTimeDropDown';
import {RadioButton} from 'react-native-paper';
import DeleteIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import Modal from 'react-native-modal';

import GenderSelectDropdown from '../../../Component/input/GenderDropDown';

const SignupValidationSchema = yup.object().shape({
  title: yup
    .string()
    .min(3, 'Too Short')
    .max(500, 'Too Long')
    .required(' Enter Organization Title'),
  startTime: yup.string().required(' Enter Start  Time'),

  description: yup
    .string()
    .min(3, 'Too Short')
    .max(500, 'Too Long')
    .required('Enter Description'),
  address: yup
    .string()
    .min(3, 'Too Short')
    .max(500, 'Too Long')
    .required('Enter Address'),
  endTime: yup
    .string()
    .min(3, 'Too Short')
    .max(500, 'Too Long')
    .required('Enter End Time'),
  shortDescription: yup
    .string()
    .min(3, 'Too Short')
    .max(500, 'Too Long')
    .required('Enter  Description'),
  // Gender: yup
  //   .string()
  //   .min(1, 'Please select gender')
  //   .required('Gender is required'),

  Typeofevent: yup
    .string()
    .min(1, 'Please select event type')
    .required('Event type is required'),

  Requirements: yup
    .string()
    .min(1, 'Please select Requirements')
    .required('Requirements are required'),
});

const requestLocationPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Geolocation Permission',
        message: 'Can we access your location?',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    //console.log('granted', granted);
    if (granted === 'granted') {
      //console.log('You can use Geolocation');
      return true;
    } else {
      console.log('You cannot use Geolocation');
      return false;
    }
  } catch (err) {
    return false;
  }
};
const AddEvent = ({navigation}) => {
  let profile_Image = null;
  const [image, setImage] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState('');
  const [dateevent, setEventdate] = useState('');
  const [dateevent2, setEventdate2] = useState('');

  const [dateendevent, setendEventdate] = useState('');
  const minDate = new Date().toISOString().split('T')[0];

  // CurrentlyWorkingOnthis
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [OpenedEndDate, setOpenEndDate] = useState(false);
  const [title,settitle]=useState('');
  const [description, setDescription] = useState('');
const [Typeofevent, setTypeofevent] = useState('');
const [Country, setCountry] = useState('');
const [streetAddress, setStreetAddress] = useState('');
const [City, setCity] = useState('');
const [state, setState] = useState('');
const [zipcode, setZipcode] = useState('');
const [Name, setName] = useState('');
const [phnumber, setPhnumber] = useState('');
const [emailaddress, setEmailaddress] = useState('');
  


  const [Gender, setGender] = useState('1');
  // console.log('selectgender', Gender);

  //=============  ALL ABOUT DYNAMIC INPUT ============

  //const [roles, setRoles] = useState([{value: '', error: false}]);
  // const [roles, setRoles] = useState([{ title: '', volunteers: '', gender: '', requirements: '', startDate: '', endDate: '', startTime: '', endTime: '' }]);
  const [openDatePicker, setOpenDatePicker] = useState({ index: null, type: '' });
  
  
  // const addRole = () => {
  //   setRoles(prevRoles => [
  //     ...prevRoles,
  //     { title: '', volunteers: '', gender: '', requirements: '', startDate: '', endDate: '', startTime: '', endTime: '', }
  //   ]);
  // };
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [selectedRoleIndex, setSelectedRoleIndex] = useState(null);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(null);
  const [tempDate, setTempDate] = useState(new Date());
    // Open date picker modal
    const openDatePicker1 = (roleIndex, slotIndex) => {
      setSelectedRoleIndex(roleIndex);
      setSelectedSlotIndex(slotIndex);
      setDatePickerVisible(true);
    };
  
    // Confirm selected date
    const confirmDate = () => {
      const updatedRoles = [...roles];
      updatedRoles[selectedRoleIndex].timeSlots[selectedSlotIndex].date =
        tempDate.toISOString().split('T')[0]; // Format date as YYYY-MM-DD
      setRoles(updatedRoles);
      setDatePickerVisible(false);
    };
  const [roles, setRoles] = useState([
    { 
      title: '', 
      volunteers: '', 
      gender: '', 
      requirements: '', 
      startDate: '', 
      endDate: '', 
      timeSlots: [
        { startTime: '', endTime: '', date: '', volunteerCount: '' },
      ], // Array for multiple time slots
    }
  ]);
  
  // Add a new role
  const addRole = () => {
    setRoles(prevRoles => [
      ...prevRoles,
      { 
        title: '', 
        volunteers: '', 
        gender: '', 
        requirements: '', 
        startDate: '', 
        endDate: '', 
        timeSlots: [
          { startTime: '', endTime: '', date: '', volunteerCount: '' },
        ], // Initialize with one empty time slot
      }
    ]);
  };
  const addTimeSlot = (roleIndex) => {
    const updatedRoles = [...roles];
    updatedRoles[roleIndex].timeSlots.push({
      startTime: '',
      endTime: '',
      date: '',
      volunteerCount: '',
    });
    setRoles(updatedRoles);
  };
  
  // Delete a time slot for a specific role
  const deleteTimeSlot = (roleIndex, slotIndex) => {
    const updatedRoles = [...roles];
    updatedRoles[roleIndex].timeSlots = updatedRoles[roleIndex].timeSlots.filter(
      (_, i) => i !== slotIndex
    );
    setRoles(updatedRoles);
  };
  
  // Handle input changes for role fields
  const handleInputChange = (value, field, roleIndex) => {
    const updatedRoles = [...roles];
    updatedRoles[roleIndex][field] = value;
    setRoles(updatedRoles);
  };
  
  // Handle input changes for time slots
  const handleTimeSlotChange = (value, roleIndex, slotIndex, field) => {
    const updatedRoles = [...roles];
    updatedRoles[roleIndex].timeSlots[slotIndex][field] = value;
    setRoles(updatedRoles);
  };
  



  const handleDelete = index => {
    const updatedRoles = roles.filter((_, i) => i !== index);
    setRoles(updatedRoles);
  };
  const handleDateChange = (date, index, type) => {
    const updatedRoles = [...roles];
  
    // Format date to YYYY-MM-DD
    const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    
    updatedRoles[index][type] = formattedDate; // Update the specific role's date
    setRoles(updatedRoles); // Update the state with the new roles
    setOpenDatePicker({ index: null, type: '' }); // Close the date picker
  };
  
  

  // const handleInputChange = (value, field, index) => {
  //   const updatedRoles = [...roles];
  //   updatedRoles[index][field] = value;
  //   setRoles(updatedRoles);
  // };

  console.log(roles,'addeventrolesroles')
  const validateRoles = () => {
    let isValid = true;
    const updatedRoles = roles.map(role => {
      if (role.title.trim() === '' || role.volunteers.trim() === '' || role.gender.trim() === '' || role.requirements.trim() === '') {
        isValid = false;
        return { ...role, error: true };
      }
      return { ...role, error: false };
    });
    setRoles(updatedRoles);
    return isValid;
  };

  const handleStartTimeChange = value => {
    setStartTime(value);
    if (value && endTime && value >= endTime) {
      setError('Start time must be less than end time');
    } else {
      setError('');
    }
  };

  const handleEndTimeChange = value => {
    setEndTime(value);
    if (value && startTime && startTime >= value) {
      setError('End time must be greater than start time');
    } else {
      setError('');
    }
  };
  const addEvent = async ({
    userId,
    orgId,
    eventDate,
    startTime,
    endTime,
    eventEndDate,
    typeOfEvents,
    title,
    description,
    country,
    streetAddress,
    city,
    state,
    zipcode,
    pocName,
    phoneNumber,
    email,
    imageFile
  }) => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=f3odp7jbilfq0205c2il2hju8e");
  
    const formdata = new FormData();
    formdata.append('user_id', global.userid);
formdata.append('org_id', global.org_id);
formdata.append('title', title);
formdata.append('description', description);
formdata.append('street_address', streetAddress);
formdata.append('event_end_date', eventDate);
formdata.append('event_date', eventEndDate);
formdata.append('type_of_events', typeOfEvents);
// formdata.append('role', roles.map(role => role.value));
formdata.append('start_time', startTime);
formdata.append('end_time', endTime);
formdata.append('Country', country);
formdata.append('poc_name', pocName);
formdata.append('zipcode', zipcode);
formdata.append('city', city);
formdata.append('state', state);
formdata.append('email', email);
// formdata.append('image', {
//   uri: image.uri,
//   type: image.type,
//   name: image.fileName,
// });
    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: formdata,
      redirect: "follow"
    };
  
    try {
      const response = await fetch("https://fisdemoprojects.com/volmanNew/api/add-events.php", requestOptions);
      const result = await response.json(); 
  
      console.log(result, 'response'); // Log the response from the API
  
      if (result.success === 'Event Added Successfully.') {
        if (Platform.OS === 'android') {
          ToastAndroid.show('Add Successfully', ToastAndroid.SHORT);
          navigation.goBack();
        } else {
          alert('Add Successfully');
          navigation.goBack();
        }
      } else {
        if (Platform.OS === 'android') {
          ToastAndroid.show(`${result.error}`, ToastAndroid.LONG);
        } else {
          alert('Something Went Wrong');
        }
      }
    } catch (error) {
      console.log('Fetch error:', error);
      if (Platform.OS === 'android') {
        ToastAndroid.show('An error occurred', ToastAndroid.SHORT);
      } else {
        alert('An error occurred');
      }
    }
  
    // Additional validation checks
    // if (!imageFile) {
    //   if (Platform.OS === 'android') {
    //     ToastAndroid.show('Choose Image', ToastAndroid.SHORT);
    //   } else {
    //     alert('Choose Image');
    //   }
    // }  {
    //   if (Platform.OS === 'android') {
    //     ToastAndroid.show('Validation failed. Please fill all role fields.', ToastAndroid.SHORT);
    //   } else {
    //     alert('Validation failed. Please fill all role fields.');
    //   }
    // }
  };
  
  // Example usage of the function:

  const handleAddEvent = () => {
    // Call addEvent function with the required parameters
    addEvent({
      userId: "198",
      orgId: "102",
      eventDate: "2024-11-06",
      startTime: "1:00",
      endTime: "5:00",
      eventEndDate: "2024-11-08",
      typeOfEvents: "Conference",
      title: "Annual Meetup",
      description: "This is the annual meetup for industry professionals to network and share insights.",
      country: "USA",
      streetAddress: "456 Park Ave",
      city: "New York",
      state: "NY",
      zipcode: "10001",
      pocName: "Jane Smith",
      phoneNumber: "+1 212-555-9876",
      email: "jane.smith@conference.com",
      // Make sure this is set properly in your component
    });
  };

  

  // const addInput = () => {
  //   setRoles(prevRoles => [...prevRoles, {value: '', error: false}]);
  // };

  // const validateRoles = () => {
  //   let isValid = true;
  //   const updatedRoles = roles.map(role => {
  //     if (role.value.trim() === '') {
  //       isValid = false;
  //       return {...role, error: true};
  //     } else {
  //       return {...role, error: false};
  //     }
  //   });
  //   setRoles(updatedRoles);
  //   return isValid;
  // };

 
  // const handleDelete = indexToDelete => {
  //   const updatedRoles = roles.filter((role, index) => index !== indexToDelete);
  //   setRoles(updatedRoles);
  // };

  const removeInput = number => {
    // remove from the array by index value
    refInputs.current.splice(i, 1)[0];
    // decrease the number of inputs
    setNumInputs(value => value - 1);
  };

  // =========================================================

  //console.log(minDate);
  const onGallery = async () => {
    const options = {
      title: 'Select Image',
      type: 'library',
      options: {
        maxHeight: 200,
        maxWidth: 200,
        selectionLimit: 1,
        mediaType: 'photo',
        includeBase64: false,
      },
    };
    const result = await launchImageLibrary(options);
    //console.log(result);

    if (result.didCancel) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('You cancel the Gallery', ToastAndroid.SHORT);
      } else {
        alert('You cancel the Gallery');
      }
    } else if (result.error) {
      console.log('ImagePicker Error: ', response.error);
    } else if (result.customButton) {
      // console.log('User tapped custom button: ', response.customButton);
    } else {
      // console.log(result.assets[0],'im');
      setImage(result.assets[0]);
    }
  };
  //console.log(date);
  // const handleStartTimeChange = value => {
  //   setStartTime(value);
  //   if (value && endTime && value >= endTime) {
  //     setError('Start time must be less than end time');
  //   } else {
  //     setError('');
  //   }
  // };

  // const handleEndTimeChange = value => {
  //   setEndTime(value);
  //   if (value && startTime && startTime >= value) {
  //     setError('End time must be greater than start time');
  //   } else {
  //     setError('');
  //   }
  // };
  if (dateevent <= minDate) {
    //console.log('Min date');
  } else {
    //console.log('Max date');
  }
  // console.log('global.org_id',global.org_id)
  // console.log('global.userid',global.userId)


  const handleSubmit1 = async (values) => {
    console.log(title, 'title');
    console.log(description, 'title');
    console.log(Typeofevent, 'title');
    console.log(Country, 'title');
    console.log(City, 'title');
    console.log(state, 'title');
    console.log(zipcode, 'title');
    console.log(Name, 'title');
    console.log(phnumber, 'title');
    console.log(emailaddress, 'title');
    console.log(streetAddress, 'title');



    try {
      const myHeaders = new Headers();
      myHeaders.append('Cookie', 'PHPSESSID=e8dc1269cf42c7a86d6d79aa1eddd937');
  
      const formdata = new FormData();
      formdata.append('user_id', global.userid);
      formdata.append('org_id', '100');
      formdata.append('title', title);
      formdata.append('description', description);
      formdata.append('street_address', streetAddress);
      formdata.append('event_end_date', dateevent2);
      formdata.append('event_date', dateevent);
      formdata.append('type_of_events', Typeofevent);
      // formdata.append('role', roles.map(role => role.value).join(','));
      formdata.append('start_time', startTime);
      formdata.append('end_time', endTime);
      formdata.append('country', Country);
      formdata.append('poc_name', Name);
      formdata.append('zipcode',zipcode);
      formdata.append('city', City);
      formdata.append('state', state);
      formdata.append('email', emailaddress);
      formdata.append('phone_number', phnumber);
      formdata.append('image', {
        uri: image.uri,
        type: image.type,
        name: image.fileName,
      });
      roles.forEach((role, index) => {
        formdata.append(`roles[${index}][role_title]`, role.title || '');
        formdata.append(`roles[${index}][requirements]`, role.requirements || '');
        formdata.append(`roles[${index}][total_volunteers]`, role.volunteers || '');
        formdata.append(`roles[${index}][male]`, role.gender === 'male' ? '1' : '0'); // Assuming gender is 'male' or 'female'
        formdata.append(`roles[${index}][publish]`, role.publish || '0'); // Set default publish value
        formdata.append(`roles[${index}][event_date]`, role.startDate || ''); // Assuming startDate is the event date
        formdata.append(`roles[${index}][start_time]`, role.startTime || '');
        formdata.append(`roles[${index}][end_time]`, role.endTime || '');
        role.timeSlots.forEach((slot, slotIndex) => {
          formdata.append(`roles[${index}][time_slots][${slotIndex}][start_time]`, slot.startTime);
          formdata.append(`roles[${index}][time_slots][${slotIndex}][end_time]`, slot.endTime);
          formdata.append(`roles[${index}][time_slots][${slotIndex}][required_volunteers]`, slot.volunteerCount);
          formdata.append(`roles[${index}][time_slots][${slotIndex}][date]`, slot.date);


        });
      });
  
      const requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow',
      };
  
      const response = await fetch(APIS.AddEvent, requestOptions);
      const result = await response.json();
       console.log(result,"status");
      if (result.status === 'success') {
        const message = Platform.OS === 'android' ? 'Added Successfully' : 'Added Successfully';
        ToastAndroid.show(message, ToastAndroid.SHORT);
        navigation.goBack();
      } else {
        alert('Event addition failed');
      }
    } catch (error) {
      console.error('Error submitting form: ', error);
    }
  };
  
  console.log(JSON.stringify(roles, null, 2), 'addeventrolesroles');



  return (
    <Formik
      initialValues={{
        title: '',
        startTime: '',
        endTime: '',
        // lat: '',
        // long: '',
        //shortDescription: '',
        description: '',
        //address: '',
        //requireno: '',
        //pocname: '',
        phnumber: '',
        emailaddress: '',
        //startDate: '',
       // EndDate: '',
        //Requirements: '',
        Typeofevent: '',
       // Gender: '',
        Country:'',
        Name:'',
        state:'',
        City:'',
        zipcode:'',
        street_address:'',
      //  roles: [''],
      }}



      
//       onSubmit={values => {
//         console.log(values,'addvalues')
//         if (image) {
//          if (validateRoles()) {
//            var myHeaders = new Headers();
//            myHeaders.append(
//              'Cookie',
//              'PHPSESSID=e8dc1269cf42c7a86d6d79aa1eddd937',
//            );
//            var formdata = new FormData();
//            formdata.append('user_id', global.userid);
//            formdata.append('org_id', global.org_id);
//            formdata.append('title', values.title);
//            formdata.append('description', values.description);
//            formdata.append('street_address', values.street_address);
//            formdata.append('event_end_date', dateevent2);
//            formdata.append('event_date', dateevent);
//            formdata.append('type_of_events', values.Typeofevent);
//            formdata.append('role', roles.map(role => role.value).join(',')); // Adjust role if needed
//            formdata.append('start_time', startTime);
//            formdata.append('end_time', endTime);
//            formdata.append('Country', values.Country);
//            formdata.append('poc_name', values.Name);
//            formdata.append('zipcode', values.zipcode);
//            formdata.append('city', values.City);
//            formdata.append('state', values.state);
//            formdata.append('email', values.emailaddress);
//            formdata.append('phone_number', values.phnumber);

//            formdata.append('image', {
//              uri: image.uri,
//              type: image.type,
//              name: image.fileName,
//            });
//            var requestOptions = {
//              method: 'POST',
//              headers: myHeaders,
//              body: formdata,
//              redirect: 'follow',
//            };


// console.log('User ID:', global.userid);
// console.log('Organization ID:', global.org_id);
// console.log('Title:', values.title);
// console.log('Description:', values.description);
// console.log('Street Address:', values.street_address);
// console.log('Event End Date:', dateevent2);
// console.log('Event Date:', dateevent);
// console.log('Type of Events:', values.Typeofevent);
// console.log('Roles:', roles.map(role => role.value));
// console.log('Start Time:', startTime);
// console.log('End Time:', endTime);
// console.log('Country:', values.Country);
// console.log('POC Name:', values.Name);
// console.log('Zip Code:', values.zipcode);
// console.log('City:', values.City);
// console.log('State:', values.state);
// console.log('Email Address:', values.emailaddress);
// console.log('Image URI:', image.uri);
// console.log('Image Type:', image.type);
// console.log('Image Name:', image.fileName);



//            fetch(APIS.AddEvent, requestOptions)
//              .then(response => response.json())
//              .then(r => {
//                console.log(r, 'errro');
//                if (r.success === 'Event Added Successfully.') {
//                  if (Platform.OS === 'android') {
//                    ToastAndroid.show('Add Successfully', ToastAndroid.SHORT);
//                    navigation.goBack();
//                  } else {
//                    alert('Add Successfully');
//                    navigation.goBack();
//                  }
//                } else {
//                  if (Platform.OS === 'android') {
//                    ToastAndroid.show(`${r.error}`, ToastAndroid.LONG);
//                  } else {
//                    alert('Something Went Wrong');
//                  }
//                }
//              })
         

//              .catch(error => console.log('error', error));
//          } else {
//            if (Platform.OS === 'android') {
//              ToastAndroid.show(
//                'Validation failed. Please fill all role fields.',
//                ToastAndroid.SHORT,
//              );
//            } else {
//              alert('Validation failed. Please fill all role fields.');
//            }
//          }
//        } else {
//          if (Platform.OS === 'android') {
//            if (image === '') {
//              ToastAndroid.show('Choose Image', ToastAndroid.SHORT);
//            }
//          } else {
//            alert('Choose Image');
//          }
//        }
//      }}
// onSubmit={async values => {
//   Alert.alert("Form Data", JSON.stringify(values, null, 2));
//   console.log(values, 'addvalues');
//   if (image && validateRoles()) {
//       const myHeaders = new Headers();
//       myHeaders.append('Cookie', 'PHPSESSID=e8dc1269cf42c7a86d6d79aa1eddd937');

//       const formdata = new FormData();
//       formdata.append('user_id', global.userid);
//       formdata.append('org_id', global.org_id);
//       formdata.append('title', values.title);
//       formdata.append('description', values.description);
//       formdata.append('street_address', values.street_address);
//       formdata.append('event_end_date', dateevent2);
//       formdata.append('event_date', dateevent);
//       formdata.append('type_of_events', values.Typeofevent);
//       formdata.append('role', roles.map(role => role.value).join(','));
//       formdata.append('start_time', startTime);
//       formdata.append('end_time', endTime);
//       formdata.append('Country', values.Country);
//       formdata.append('poc_name', values.Name);
//       formdata.append('zipcode', values.zipcode);
//       formdata.append('city', values.City);
//       formdata.append('state', values.state);
//       formdata.append('email', values.emailaddress);
//       formdata.append('phone_number', values.phnumber);

//       formdata.append('image', {
//           uri: image.uri,
//           type: image.type,
//           name: image.fileName,
//       });

//       const requestOptions = {
//           method: 'POST',
//           headers: myHeaders,
//           body: formdata,
//           redirect: 'follow',
//       };

//       try {
//           const response = await fetch(APIS.AddEvent, requestOptions);
//           const r = await response.json();

//           if (r.success === 'Event Added Successfully.') {
//               Platform.OS === 'android' ? 
//                   ToastAndroid.show('Add Successfully', ToastAndroid.SHORT) : 
//                   alert('Add Successfully');
//               navigation.goBack();
//           } else if (r.error) {
//               Platform.OS === 'android' ? 
//                   ToastAndroid.show(`${r.error}`, ToastAndroid.LONG) : 
//                   alert(r.error || 'Something Went Wrong');
//           }
//       } catch (error) {
//           console.log('Fetch error:', error);
//       }
//   } else {
//       const errorMsg = !image ? 'Choose Image' : 'Validation failed. Please fill all role fields.';
//       Platform.OS === 'android' ? 
//           ToastAndroid.show(errorMsg, ToastAndroid.SHORT) : 
//           alert(errorMsg);
//   }
// }}

onSubmit={handleSubmit1}
      validationSchema={SignupValidationSchema}>
      {({
        values,
        errors,
        touched,
        handleChange,
        isValid,
        setFieldValue,
        setFieldTouched,
        handleSubmit,
      }) => (
        <View style={{width: width, flex: 1}}>
          <Header Text="New Event" />
          <ScrollView>
            <View
              style={{
                position: 'relative',
                flex: 1,
              }}>
              {!image ? (
                <Image
                  source={require('../../../Assets/profile_image.png')}
                  style={{
                    width: 120,
                    height: 120,
                    alignSelf: 'center',
                    marginVertical: 15,
                    borderWidth: 3,
                    borderColor: color.white,
                    borderRadius: 120,
                  }}
                />
              ) : (
                <Image
                  source={{uri: image.uri}}
                  style={{
                    width: 120,
                    height: 120,
                    alignSelf: 'center',
                    marginVertical: 15,
                    borderRadius: 120,
                  }}
                />
              )}
              <TouchableOpacity
                onPress={onGallery}
                style={{
                  backgroundColor: color.white,
                  width: 40,
                  height: 40,
                  borderRadius: 40,
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'absolute',
                  marginTop: 100,
                  marginLeft: 200,
                }}>
                <Icon name="camera" size={25} color={color.black} />
              </TouchableOpacity>
            </View>
            <View style={styles.container}>
              <View style={styles.contentStyle}>
              <C_TextInput
  onChangeText={(text) => {
    settitle(text); // Update the state
    handleChange('title')(text); // Update the form value in Formik
  }}
  value={title} // Use the state value
  onBlur={() => setFieldTouched('title')}
  style={styles.inputStyl}
  placeholder="Title"
  placeholderTextColor="#444444"
/>
                

                {touched.title && errors.title && (
                  <Text style={styles.validationerror}>{errors.title}</Text>
                )}

<C_TextInput
  multiline
  onChangeText={(text) => {
    setDescription(text);
    handleChange('description')(text);
  }}
  value={description}
  onBlur={() => setFieldTouched('description')}
  style={styles.inputStyl}
  placeholder="Description"
  placeholderTextColor="#444444"
/>
                {touched.description && errors.description && (
                  <Text style={styles.validationerror}>
                    {errors.description}
                  </Text>
                )}

                {/*  ================ This Date Select ================ */}
                {/* REFERENCE 2 */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}>
                  <View style={styles.DateInnerContainer}>
                    <View>
                      <TouchableOpacity
                        onPress={() => setOpen(true)}
                        style={{
                          marginLeft: 10,
                          height: 50,
                          backgroundColor: color.white,
                          justifyContent: 'space-around',
                          alignItems: 'center',
                          flexDirection: 'row',
                          borderRadius: 4,
                        }}>
                        <Text
                          style={{
                            fontSize: 15,
                            color: color.black,
                            paddingStart: 5,
                          }}>
                          Start Date:
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text
                      style={{fontSize: 13, color: color.black, marginLeft: 6}}>
                      {dateevent && dateevent}
                    </Text>
                  </View>

                  {touched.dateevent && errors.dateevent && (
                    <Text style={styles.validationerror}>
                      {errors.dateevent}
                    </Text>
                  )}

                  {/* <View style={styles.DateInnerContainer}>
                    <View>
                      <TouchableOpacity
                        onPress={() => setOpenEndDate(true)}
                        style={{
                          marginLeft: 10,
                          height: 50,
                          backgroundColor: color.white,
                          justifyContent: 'space-around',
                          alignItems: 'center',

                          flexDirection: 'row',
                          borderRadius: 4,
                        }}>
                        <Text
                          style={{
                            fontSize: 15,
                            color: color.black,
                            paddingStart: 5,
                          }}>
                          End Date:
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text
                      style={{fontSize: 13, color: color.black, marginLeft: 6}}>
                      {dateevent2 && dateevent2}
                    </Text>
                  </View> */}

                  <View style={styles.inputContent}>
                    <StartTimeDropDownPicker
                      defaultButtonText={'Start Time'}
                      onSelect={(selectedItem, index) => {
                        //console.log(selectedItem);
                        handleStartTimeChange(selectedItem);
                        setFieldValue('startTime', selectedItem);
                      }}
                    />
                  </View>
                </View>

                {/* =================== Start and End Time ==================*/}
                <View style={styles.inputContainer}>
                  <View style={styles.DateInnerContainer}>
                    <View>
                      <TouchableOpacity
                        onPress={() => setOpenEndDate(true)}
                        style={{
                          marginLeft: 10,
                          height: 50,
                          backgroundColor: color.white,
                          justifyContent: 'space-around',
                          alignItems: 'center',

                          flexDirection: 'row',
                          borderRadius: 4,
                        }}>
                        <Text
                          style={{
                            fontSize: 15,
                            color: color.black,
                            paddingStart: 5,
                          }}>
                          End Date:
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text
                      style={{fontSize: 13, color: color.black, marginLeft: 6}}>
                      {dateevent2 && dateevent2}
                    </Text>
                  </View>

                  {/* <View style={styles.inputContent}>
                    <StartTimeDropDownPicker
                      defaultButtonText={'Start Time'}
                      onSelect={(selectedItem, index) => {
                        //console.log(selectedItem);
                        handleStartTimeChange(selectedItem);
                        setFieldValue('startTime', selectedItem);
                      }}
                    />
                  </View> */}

                  <View style={styles.inputContent}>
                    <EndTimeDropDown
                      defaultButtonText={'End Time'}
                      onSelect={(selectedItem, index) => {
                        handleEndTimeChange(selectedItem);
                        setFieldValue('endTime', selectedItem);
                      }}
                    />
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  {touched.endTime && errors.endTime && (
                    <Text style={styles.validationerror}>
                      {errors.endTime}
                    </Text>
                  )}
                  {touched.endTime && errors.endTime && (
                    <Text style={styles.validationerror}>{errors.endTime}</Text>
                  )}
                </View>

                {/* ============== Event Type ============== */}
                <C_TextInput
  multiline
  onChangeText={(text) => {
    setTypeofevent(text);
    handleChange('Typeofevent')(text);
  }}
  value={Typeofevent}
  onBlur={() => setFieldTouched('Typeofevent')}
  style={styles.inputStyl}
  placeholder="Type of event"
  placeholderTextColor="#444444"
/>
                {touched.Typeofevent && errors.Typeofevent && (
                  <Text style={styles.validationerror}>
                    {errors.Typeofevent}
                  </Text>
                )}

                {/* ============== Requirements ============== */}
                {/* <C_TextInput
                  multiline={true}
                  onChangeText={handleChange('Requirements')}
                  value={values.Requirements}
                  onBlur={() => setFieldTouched('Requirements')}
                  style={styles.inputStyl}
                  placeholder="Requirements"
                  placeholderTextColor="#444444"
                />

                {touched.Requirements && errors.Requirements && (
                  <Text style={styles.validationerror}>
                    {errors.Requirements}
                  </Text>
                )} */}

                {/* ============ Gender Radio Button =========== */}

                {/* <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <RadioButton.Group
                    onValueChange={value => {
                      setFieldValue('Gender', value), setGender(value);
                    }}
                    value={Gender}>
                    <View style={{flexDirection: 'row', marginLeft: 10}}>
                      <View style={styles.RadioButtonStyle}>
                        <RadioButton value="1" />
                        <Text>Male</Text>
                      </View>

                      <View style={styles.RadioButtonStyle}>
                        <RadioButton value="0" />
                        <Text>Female</Text>
                      </View>
                    </View>
                  </RadioButton.Group>
                </View> */}

                {/* <View>
                  <GenderSelectDropdown
                    defaultButtonText="Select Gender"
                    onSelect={value => {
                      setFieldValue('Gender', value), setGender(value);
                    }}
                    value={Gender}
                  />
                </View> */}

                {/* <C_TextInput
                  multiline={true}
                  onChangeText={handleChange('shortDescription')}
                  value={values.shortDescription}
                  onBlur={() => setFieldTouched('shortDescription')}
                  style={styles.inputStyl}
                  placeholder="Short Description"
                  placeholderTextColor="#444444"
                />

                {touched.shortDescription && errors.shortDescription && (
                  <Text style={styles.validationerror}>
                    {errors.shortDescription}
                  </Text>
                )} */}

              <Text
              style={{color:'black',fontSize:15,fontWeight:'bold'}}
              >Location</Text>

<C_TextInput
  onChangeText={(text) => {
    setCountry(text);
    handleChange('Country')(text);
  }}
  value={Country}
  onBlur={() => setFieldTouched('Country')}
  style={styles.inputStyl}
  placeholder="Country"
  placeholderTextColor="#444444"
/>
                {touched.Country && errors.Country && (
                  <Text style={styles.validationerror}>{errors.Country}</Text>
                )}

                {/* ======================== Add Role =============== */}

                <View>
               
                <C_TextInput
  multiline
  onChangeText={(text) => {
    setStreetAddress(text);
    handleChange('street_address')(text);
  }}
  value={streetAddress}
  onBlur={() => setFieldTouched('street_address')}
  style={styles.inputStyl}
  placeholder="Street Address"
  placeholderTextColor="#444444"
/>
                  {touched.street_address && errors.street_address && (
                    <Text style={styles.validationerror}>{errors.street_address}</Text>
                  )}

                  
<C_TextInput
  multiline
  onChangeText={(text) => {
    setCity(text);
    handleChange('City')(text);
  }}
  value={City}
  onBlur={() => setFieldTouched('City')}
  style={styles.inputStyl}
  placeholder="City"
  placeholderTextColor="#444444"
/>
                  {touched.City && errors.City && (
                    <Text style={styles.validationerror}>{errors.City}</Text>
                  )}
                  <C_TextInput
  multiline
  onChangeText={(text) => {
    setState(text);
    handleChange('state')(text);
  }}
  value={state}
  onBlur={() => setFieldTouched('state')}
  style={styles.inputStyl}
  placeholder="State"
  placeholderTextColor="#444444"
/>
                  {touched.state && errors.state && (
                    <Text style={styles.validationerror}>{errors.state}</Text>
                  )}

<C_TextInput
  multiline
  onChangeText={(text) => {
    setZipcode(text);
    handleChange('zipcode')(text);
  }}
  value={zipcode}
  onBlur={() => setFieldTouched('zipcode')}
  style={styles.inputStyl}
  placeholder="Zip code"
  placeholderTextColor="#444444"
/>
                  {touched.zipcode && errors.zipcode && (
                    <Text style={styles.validationerror}>{errors.zipcode}</Text>
                  )}

<Text
              style={{color:'black',fontSize:15,fontWeight:'bold'}}
              >Point of Contact</Text>


<C_TextInput
  multiline
  onChangeText={(text) => {
    setName(text);
    handleChange('Name')(text);
  }}
  value={Name}
  onBlur={() => setFieldTouched('Name')}
  style={styles.inputStyl}
  placeholder="Name"
  placeholderTextColor="#444444"
/>
                  {touched.Name && errors.Name && (
                    <Text style={styles.validationerror}>{errors.Name}</Text>
                  )}
                 <C_TextInput
  multiline
  onChangeText={(text) => {
    setPhnumber(text);
    handleChange('phnumber')(text);
  }}
  value={phnumber}
  onBlur={() => setFieldTouched('phnumber')}
  style={styles.inputStyl}
  placeholder="Phone Number"
  placeholderTextColor="#444444"
/>
                  {touched.phnumber && errors.phnumber && (
                    <Text style={styles.validationerror}>{errors.phnumber}</Text>
                  )}

<C_TextInput
  multiline
  onChangeText={(text) => {
    setEmailaddress(text);
    handleChange('emailaddress')(text);
  }}
  value={emailaddress}
  onBlur={() => setFieldTouched('emailaddress')}
  style={styles.inputStyl}
  placeholder="Email Address"
  placeholderTextColor="#444444"
/>
                  {touched.emailaddress && errors.emailaddress && (
                    <Text style={styles.validationerror}>{errors.emailaddress}</Text>
                  )}



<Text
              style={{color:'black',fontSize:15,fontWeight:'bold'}}
              >Add Role</Text>
<View>
      {roles.map((role, index) => (
        <View key={index} style={{ flexDirection: 'column', marginBottom: 10 }}>
          <C_TextInput
            style={styles.inputStyl}
            placeholder="Role Title"
            placeholderTextColor="#444444"
            value={role.title}
            onChangeText={value => handleInputChange(value, 'title', index)}
          />

         
          <View style={styles.inputContainer}>

          <View style={styles.DateInnerContainer}>
            <TouchableOpacity onPress={() => setOpenDatePicker({ index, type: 'startDate' })} style={styles.dateButton}>
              <Text style={{ fontSize: 15, color: '#000', paddingStart: 5 }}>Start Date:</Text>
            </TouchableOpacity>
            <Text style={{ color: 'black' }}>{role.startDate || 'Select a date'}</Text>
          </View>
          <View style={{width:'50%'}}>

          {/* <StartTimeDropDownPicker
              onSelect={value => handleInputChange(value, 'startTime', index)}
              defaultButtonText={'Start Time'}
            /> */}
            </View>

</View>

       
          <View style={styles.inputContainer}>

          <View style={styles.DateInnerContainer}>
            <TouchableOpacity onPress={() => setOpenDatePicker({ index, type: 'endDate' })} style={styles.dateButton}>
              <Text style={{ fontSize: 15, color: '#000', paddingStart: 5 }}>End Date:</Text>
            </TouchableOpacity>
            <Text style={{ color: 'black' }}>{role.endDate || 'Select a date'}</Text>
          </View>

          <View style={{width:'50%'}}>
           
            {/* <EndTimeDropDown
              onSelect={value => handleInputChange(value, 'endTime', index)}
              defaultButtonText={'End Time'}
            /> */}
          </View>
</View>
          
          <C_TextInput
            style={styles.inputStyl}
            placeholder="Number of Volunteers"
            placeholderTextColor="#444444"
            value={role.volunteers}
            keyboardType="numeric"
            onChangeText={value => handleInputChange(value, 'volunteers', index)}
          />
          <C_TextInput
            style={styles.inputStyl}
            placeholder="Gender"
            placeholderTextColor="#444444"
            value={role.gender}
            onChangeText={value => handleInputChange(value, 'gender', index)}
          />
          <C_TextInput
            style={styles.inputStyl}
            placeholder="General Requirements"
            placeholderTextColor="#444444"
            value={role.requirements}
            onChangeText={value => handleInputChange(value, 'requirements', index)}
          />
            {/* Time Slots Section */}
      {role.timeSlots.map((slot, slotIndex) => (
        <View key={slotIndex} style={{ flexDirection: 'column', alignItems: 'center', marginBottom: 10,width:'50%',justifyContent:'space-between' }}>
          <StartTimeDropDownPicker
            onSelect={value => handleTimeSlotChange(value, index, slotIndex, 'startTime')}
            defaultButtonText="Start Time"
          />
          <View
          style={{width:20}}></View>
          <EndTimeDropDown
            onSelect={value => handleTimeSlotChange(value, index, slotIndex, 'endTime')}
            defaultButtonText="End Time"
          />
           {/* Total Volunteer Input */}
           <TextInput
                placeholder="Total Volunteers"
                placeholderTextColor='black'
                value={slot.volunteerCount}
                onChangeText={(value) =>
                  handleTimeSlotChange(value, index, slotIndex, 'volunteerCount')
                }
                style={styles.input}
                keyboardType="numeric"
              />
               {/* Date Picker */}
               <TouchableOpacity
                onPress={() => openDatePicker1(index, slotIndex)}
                style={styles.datePickerButton}
              >
                <Text style={styles.datePickerText}>
                  {slot.date || 'Select Date'}
                </Text>
              </TouchableOpacity>
          {/* Delete Time Slot Button */}
          {role.timeSlots.length > 1 && (
            <TouchableOpacity onPress={() => deleteTimeSlot(index, slotIndex)}>
              <Image style={{ height: 20, width: 20, tintColor: 'red' }} source={require('../../../Assets/deleteIcon.png')} />
            </TouchableOpacity>
          )}
        </View>
      ))}

      {/* Add Time Slot Button */}
      <TouchableOpacity onPress={() => addTimeSlot(index)}>
        <Text style={{ color: 'blue', marginVertical: 5 }}>+ Add Time Slot</Text>
      </TouchableOpacity>


          {/* Delete Button */}
          {index !== 0 && (
            <TouchableOpacity onPress={() => handleDelete(index)}>
              <Image style={{ height: 20, width: 20, tintColor: 'red' }} source={require('../../../Assets/deleteIcon.png')} />
            </TouchableOpacity>
          )}
        </View>
      ))}

      {/* Add Role Button */}
      {/* <TouchableOpacity onPress={addRole} style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Role</Text>
      </TouchableOpacity> */}
  {/* Date Picker Modal */}
  <Modal
        visible={isDatePickerVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setDatePickerVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <DatePicker
              date={tempDate}
              onDateChange={setTempDate}
              mode="date"
            />
            <TouchableOpacity onPress={confirmDate} style={styles.confirmButton}>
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setDatePickerVisible(false)}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Date Picker */}
      {openDatePicker.index !== null && (
        <DatePicker
          modal
          open
          date={new Date()}
          onConfirm={date => handleDateChange(date, openDatePicker.index, openDatePicker.type)}
          onCancel={() => setOpenDatePicker({ index: null, type: '' })}
        />
      )}
    </View>

                  <TouchableOpacity onPress={addRole} style={styles.addButton}>
                    <Text
                      style={{
                        color: 'black',
                        fontWeight: 'bold',
                        textAlign: 'left',
                      }}>
                      + Add a new Role
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* <TouchableOpacity
                  style={styles.loginBtn}
                  onPress={async () => {
                    const hasPermission = await requestLocationPermission();
                    if (!hasPermission) {
                      return;
                    }
                    Geolocation.getCurrentPosition(
                      async position => {
                        setFieldValue('lat', position.coords.latitude);
                        setFieldValue('long', position.coords.longitude);

                        console.log('Position....... Called.......', position);
                      },
                      error => {
                        Alert.alert(`Code ${error.code}`, error.message);
                        //setLocation(null);
                      },
                      {
                        accuracy: {
                          android: 'high',
                          ios: 'best',
                        },
                        enableHighAccuracy: true,
                        timeout: 15000,
                        maximumAge: 10000,
                        distanceFilter: 0,
                        forceRequestLocation: true,
                        forceLocationManager: false,
                        showLocationDialog: true,
                      },
                    );
                  }}>
                  <Text style={styles.loginText}>Set Current Location</Text>
                </TouchableOpacity> */}
                {touched.long && errors.long && (
                  <Text
                    style={{color: 'red', fontSize: 12, alignSelf: 'center'}}>
                    {errors.long}
                  </Text>
                )}

                <TouchableOpacity
                  style={styles.loginBtn}
                  onPress={handleSubmit1}
                  
                  >
                  <Text style={styles.loginText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
            <DatePicker
              modal
              mode="date"
              open={open}
              date={date}
              onConfirm={date => {
                setOpen(false);

                var year = date.getFullYear();
                var month = (date.getMonth() + 1).toString().padStart(2, '0');
                var day = date.getDate().toString().padStart(2, '0');

                var formattedDate = year + '-' + month + '-' + day;

                //console.log(formattedDate);
                //Ref
                setEventdate(formattedDate);
                setFieldValue('startDate', formattedDate);
              }}
              onCancel={() => {
                setOpen(false);
              }}
            />


            <DatePicker2
              modal
              mode="date"
              open={OpenedEndDate}
              date={date}
              onConfirm={date => {
                setOpenEndDate(false);

                var year = date.getFullYear();
                var month = (date.getMonth() + 1).toString().padStart(2, '0');
                var day = date.getDate().toString().padStart(2, '0');
                var formattedDate = year + '-' + month + '-' + day;

                //console.log(formattedDate);
                setEventdate2(formattedDate);
                setFieldValue('EndDate', formattedDate);
              }}
              onCancel={() => {
                setOpenEndDate(false);
              }}
            />
          </ScrollView>
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  datePickerButton: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    marginRight: 10,
    elevation:3,
    backgroundColor:'white',
    width:'97%',
    marginTop:10,
    marginLeft:25,
    height: 50,
justifyContent:'center'
    },
  datePickerText: {
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  confirmButton: {
    marginTop: 20,
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
  },
  cancelButton: {
    marginTop: 10,
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
  },
 
  timeSlotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  input: {
  elevation:3,
    // paddingHorizontal: 10,
    backgroundColor:'white',
    width: '96%',
    height: 50,
    borderRadius:5,
    marginLeft:15,
    color:'black',
    
  },
  inputView: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '85%',
    height: 45,
    marginLeft: 30,
    fontSize: 20,
  },

  checkboxStyle: {
    backgroundColor: 'transparent',
  },
  textforget: {
    color: color.btnColor,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    marginTop: 50,
  },
  loginText: {
    color: 'black',
    fontWeight: 'bold',
    marginLeft: 0,
  },
  marginsecondinput: {
    marginTop: 5,
  },
  textforget1: {
    marginTop: 25,
    fontFamily: 'Georgia, serif',
    color: color.default,
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
  },

  loginBtn: {
    marginTop: 17,
    width: '50%',
    borderRadius: 6,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.btnColor,
    alignSelf: 'center',
    bottom: 10,
  },
  loginText: {
    color: 'white',
    fontWeight: 'bold',
  },

  RadioButtonStyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconsinputsetting: {
    marginTop: 10,
    marginLeft: 10,
    marginRight: 8,
  },
  inputsetting: {
    flexDirection: 'row',
  },
  ishide: {
    marginLeft: 150,
  },
  ishide2: {
    marginLeft: 97,
  },
  inputViewoptioncountry: {
    backgroundColor: '#fff',
    borderRadius: 6,
    width: '30%',
    fontSize: 18,
    paddingHorizontal: 5,
  },
  inputViewphoneno: {
    backgroundColor: '#fff',
    borderRadius: 6,
    width: '67%',
    height: normalize(55),
    marginLeft: 10,
    fontSize: 20,
    borderWidth: 1,
    borderColor: color.btnColor,
  },
  phoneContent: {
    flexDirection: 'row',
    marginTop: 5,
  },
  inputView1: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '37%',
    height: 45,
    marginLeft: '9%',
    fontSize: 20,
  },
  gender: {
    marginTop: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
  },
  gender1: {
    flexDirection: 'row',
  },

  loginText1: {
    color: color.default,
    fontSize: 15,
    marginLeft: 2,
  },
  maleText: {
    marginLeft: 15,
    backgroundColor: 'transparent',
  },
  accText: {
    alignItems: 'center',
    fontSize: 15,
    color: color.default,
  },
  accountCont: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  register: {
    fontSize: 18,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    color: color.btnColor,
    paddingLeft: 5,
  },
  contentStyle: {
    width: '90%',
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  validationerror: {
    color: 'red',
    fontSize: 12,
    marginLeft: 10,
    marginBottom: 1,
    marginTop: -4,
  },
  inputContent: {
    width: '49%',
  },

  backgroundImg: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  phoneContainer: {
    marginTop: 7,
  },
  TextInputSty: {
    fontSize: 15,
    color: color.default,
    paddingLeft: 10,
  },

  DateInnerContainer: {
    flexDirection: 'row',
    height: 50,
    width: '48%',
    borderRadius: 8,
    marginTop: 8,
    backgroundColor: color.white,
    alignItems: 'center',
  },
});

export default AddEvent;
