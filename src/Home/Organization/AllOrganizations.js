import {
  StyleSheet,
  TouchableOpacity,
  SquareView,
  SectionList,
  SafeAreaView,
  Text,
  View,
  ScrollView,
  Platform,
  ToastAndroid,
  FlatList,
  Dimensions,
  TextInput
} from 'react-native';
import React, {useState, useEffect,useCallback} from 'react';
import color from '../../Assets/colors/colors';
import {useNavigation} from '@react-navigation/native';
const {width} = Dimensions.get('window');
import CustomAllOrganizationCard from '../../Component/customAllOrganizationCard';
import CustomPopularOrganizationCard from '../../Component/customPopularProjectsCard';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
const AllOrganizations = () => {
  const navigation = useNavigation();

  const isfocused = useIsFocused();

  const [apiData, setApiData] = useState(null); // State to store API data
  const [error, setError] = useState(null); // State to store any error
  const [filteredData, setFilteredData] = useState([]); // Holds the filtered data for search
  const [searchQuery, setSearchQuery] = useState(""); // Search input value
  const handlePress = async (itemId) => {
    try {
      await AsyncStorage.setItem('selectedOrganizationId', itemId.toString());
      navigation.navigate('OrgCempaignScreen'); // Navigate to detail screen
    } catch (error) {
      console.error('Error saving organization ID:', error);
    }
  };
 

  const fetchData = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Cookie", "PHPSESSID=4gvgmd11actjaqnip3sah1u965");

    const formdata = new FormData();
    formdata.append("userid",global.userid);

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: formdata,
      redirect: "follow"
    };

    try {
      const response = await fetch(
        "https://fisdemoprojects.com/volmanNew/api/get_organizations.php",
        requestOptions
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json(); // Parse as text (or use response.json() if JSON response is expected)
      console.log("API Response all organi:", result);
      setApiData(result.organizations); // Save data in state
      setFilteredData(result.organizations || []); // Save filtered data
    } catch (error) {
      console.error("Fetch error:", error);
      setError(error.message); // Save error in state
    }
  };
  useFocusEffect(
    React.useCallback(() => {
      fetchData(); // Call the fetch function on focus
    }, [])
  );
  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query.trim() === "") {
      setFilteredData(apiData); // Reset to full data if search query is empty
    } else {
      const filtered = apiData.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredData(filtered); // Update filtered data
    }
  };

console.log(global.selectedOrgId,'globalselectedid')
console.log(global.seletedorgtitle,'globalorgtitle')

  const data1 = [
    // Your data here, you may replace these dummy values with actual data
    {
      id: '1',
      name: 'Organization 1',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing ',
    },
    {id: '2', name: 'Organization 2', description: 'Description 2'},
    {id: '3', name: 'Organization 3', description: 'Description 3'},
    // Add more data as needed
  ];
  const navigateToSpecificScreen = (organizationId) => {
    navigation.navigate('OrgCempaignScreen', { organizationId });
  };
  return (
    <View
    style={{flex:1}}
    >
    <ScrollView
   
    >
      <View style={styles.container}>
        {/* <Text style={styles.titleStyle}>Organization Near You</Text>
        <FlatList
          data={data1}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({item}) => ( 
            <CustomAllOrganizationCard
              name={item.name}
              description={item.description}
              width={width * 0.85} // Adjust width as needed
            />
          )}
          
          contentContainerStyle={{paddingHorizontal: 8}}
          ItemSeparatorComponent={() => <View style={{width: 8}} />}
          snapToInterval={width * 0.75 + 8} // Adjust spacing between items
          decelerationRate="fast"
        /> */}
        {/* <Text style={styles.titleStyle}>Popular Projects</Text>
        <FlatList
          data={data1}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({item}) => (
            <CustomAllOrganizationCard
              name={item.name}
              description={item.description}
              width={width * 0.75} // Adjust width as needed
            />
          )}
          horizontal
          contentContainerStyle={{paddingHorizontal: 8}}
          ItemSeparatorComponent={() => <View style={{width: 8}} />}
          snapToInterval={width * 0.75 + 8} // Adjust spacing between items
          decelerationRate="fast"
        /> */}
       <View style={{ flex: 1, paddingHorizontal: 16 }}>
      <TextInput
        style={{
          height: 40,
          borderColor: "gray",
          borderWidth: 1,
          borderRadius: 8,
          paddingHorizontal: 10,
          marginVertical: 10,
          backgroundColor:'white',
          elevation:5,
          color:'black'
        }}
        placeholderTextColor={'black'}
        placeholder="Search by title..."
        value={searchQuery}
        onChangeText={handleSearch} // Update search query on change
      />

      <Text style={styles.titleStyle}>All Organizations</Text>
      {error ? (
        <Text style={{ color: "red", marginTop: 10 }}>{error}</Text>
      ) : (
        <FlatList
          data={filteredData} // Use filtered data for the FlatList
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                global.selectedOrgId = item.id;
                global.seletedorgtitle = item.Title;
                navigation.navigate("OrganizationDetailScreen", { item });
                handlePress(item.id);
                navigateToSpecificScreen(global.selectedOrgId);
              }}
            >
              <CustomPopularOrganizationCard
                name={item.title}
                description={item.Description}
                width={width * 0.85} // Adjust width as needed
              />
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingHorizontal: 8 }}
          ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
          snapToInterval={width * 0.75 + 8} // Adjust spacing between items
          decelerationRate="fast"
        />
      )}
    </View>

      </View>
    </ScrollView>
    </View>
  );
};
export default AllOrganizations;
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    // flexDirection: 'column',
    flex: 1,
     marginBottom: 300,
  },
  titleStyle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: color.black,
    marginVertical: 7,
    alignSelf: 'flex-start',
  },
});
