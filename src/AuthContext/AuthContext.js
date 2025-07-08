// import React, {createContext, useReducer, useContext, useEffect} from 'react';
import React,{createContext,useReducer,useContext,useEffect} from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create the AuthContext
const AuthContext = createContext();

const initialState = {
  user: null,
  isAuth: false,
  role: null, // Add the role property
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        user: action.payload.user,
        isAuth: true,
        role: action.payload.role, // Set the role when the user logs in
      };
    case 'LOGOUT':
      return initialState;
    default:
      return state;
  }
};


export const AuthProvider = ({children}) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

//   const signinGoogle = async (userInfo, userRole) => {
//      userInfo = await AsyncStorage.getItem('userInfo');
//      userRole = await AsyncStorage.getItem('userRole');
//     console.log('user value in local storage', userRole);
//     console.log('role value in local storage', userRole);
//     if (userInfo && userRole) {
//         const data = JSON.parse(userInfo);
  
//         dispatch({type: 'LOGIN', payload: {user: JSON.parse(userInfo), userRole}});
//         global.email = data.email;
//         global.id = data.id;
//         global.name = data.name;
//         global.phone_number = data.phone_number;
        
//         global.state = data.state;
       
//         global.role = data.userRole;
       
//         global.profile = data.profile;
//       }
    
//   };
const signinGoogle = async () => {
    try {
      let userInfo = await AsyncStorage.getItem('userInfo');
      let userRole = await AsyncStorage.getItem('userRole');

    //   console.log('user value in local storage', userInfo);
    //   console.log('role value in local storage', userRole);

      if (userInfo && userRole) {
        const data = JSON.parse(userInfo);

        dispatch({type: 'LOGIN', payload: {user: data, userRole}});

        global.email = data.email;
        global.id = data.id;
        global.name = data.name;
        global.phone_number = data.phone_number;
        global.state = data.state;
        global.role = userRole; // Corrected this line
        global.profile = data.profile;
      }
    } catch (error) {
      console.error('Error signing in with Google:', error);
    }
  };


  const checkUserAuthAndRole = async () => {
    const user = await AsyncStorage.getItem('user');
    const role = await AsyncStorage.getItem('role');
    // console.log('user value in local storage', user);
    // console.log('role value in local storage', role);

    if (user && role) {
      const data = JSON.parse(user);

      dispatch({type: 'LOGIN', payload: {user: JSON.parse(user), role}});
      global.userid = data.id;
      console.log(global.userid, 'global.userid2323');
      global.Firstname = data.first_name;
      global.phone = data.phone;
      global.building_number = data.building_number;
      global.email = data.email;
    
      global.street_name = data.street_name;
      global.city = data.city;
      global.LastName = data.last_name;
      global.district_name = data.district_name;
      global.usertype = data.user_type;
      global.org_id = data.organization_id;
      console.log(global.org_id, 'global.org_idasdsads');
      global.orgaddress = data.orgDetailcity;
      global.orgdepartment_name = data.orgDetailDepartName;
      global.orgdescription = data.orgDetailDescription;
      global.orgemail = data.orgDetailEmail;
      global.orgimage = data.orgDetailImage;
      global.orgphone = data.orgDetailPhone;
      global.orgshort_description = data.orgDetailShortDepart;
      global.orgtitle = data.orgDetailTitle;
      global.orglongitude = data.orgDetaillongitude;
      global.orglatitude = data.orgDetaillatitude;
      global.zip_code = data.zip_code;
    }
  };

  useEffect(() => {
    checkUserAuthAndRole();
  }, []);

  return (
    <AuthContext.Provider value={{state, dispatch}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
