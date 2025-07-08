import { StyleSheet, ScrollView, Text, View, FlatList, TouchableOpacity, TextInput, Button } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import CardDesignJoin from '../../Component/CardDesignJoin';
import { useIsFocused, useFocusEffect } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import color from '../../Assets/colors/colors';
const JoinedOrganizations = () => {
    const [data, setData] = useState([]);
    const isfocused = useIsFocused();
    const navigation = useNavigation();
    const [filteredData, setFilteredData] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const getOrganizations = () => {
        var requestOptions = {
            method: 'GET',
        };

        fetch(`https://fisdemoprojects.com/volmanNew/api/registered-organization-record.php?user_id=${global.userid}`, requestOptions)
            .then(response => response.json())
            .then(({ member__join__orgs, response }) => {
                console.log(member__join__orgs, 'joinedorg');
                if (member__join__orgs) {
                    setData(member__join__orgs);
                    setFilteredData(member__join__orgs);
                    console.log("Data fetched:", member__join__orgs);
                }
                if (response) {
                    setData('No Organization Joined Yet');
                    console.log("No organizations joined yet.");
                }
            })
            .catch(error => {
                console.log('error', error);
                console.log("Error fetching data:", error);
            });
    };

    useFocusEffect(
        React.useCallback(() => {
            getOrganizations();
        }, [])
    );

    useEffect(() => {
      if (searchQuery === '') {
          setFilteredData(data);
      } else {
          const filtered = data.filter((item) => {
              if (item.Title) { // Check if item.Title is not null
                  return item.Title.toLowerCase().includes(searchQuery.toLowerCase());
              }
              return false; // If item.Title is null, don't include it in the filtered results
          });
          setFilteredData(filtered);
      }
  }, [searchQuery, data]);
    const Item = ({ item }) => (
        <View style={styles.cardCont}>
            <CardDesignJoin
                title={item?.Title}
                Image={item?.Image}
                description={item?.short_description}
            />
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TextInput
                    style={{
                        flex: 1,
                        height: 40,
                        borderColor: 'gray',
                        borderWidth: 1,
                        borderRadius: 8,
                        paddingHorizontal: 10,
                        marginVertical: 10,
                        backgroundColor: 'white',
                        elevation: 5,
                        color: 'black',
                    }}
                    placeholderTextColor={'black'}
                    placeholder="Search by title..."
                    value={searchQuery}
                    onChangeText={(text) => setSearchQuery(text)}
                />
                {/* {searchQuery !== '' && (
                    <Button title="Clear" onPress={() => setSearchQuery('')} />
                )} */}
            </View>

            {data === 'No Organization Joined Yet' ? (
                <View style={{ alignSelf: 'center', marginTop: '10%' }}>
                    <Text style={{ color: 'black', fontSize: 20 }}>
                        No Organization Found
                    </Text>
                </View>
            ) : (
                <View style={{ height: '50%' }}>
                    <FlatList
                        data={filteredData}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                onPress={() => {
                                    global.joinedOrgId = item.organization_id;
                                    global.joinedorgtitle = item.Title;
                                    console.log(global.joinedorgtitle, 'jointitle');
                                    navigation.navigate('Joinorgtoptab', { item });
                                }}
                            >
                                <Item item={item} />
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
        </View>
    );
};

export default JoinedOrganizations;

const styles = StyleSheet.create({
  cardCont: {
    marginBottom: 2,
    paddingHorizontal: 8,
    flexDirection: 'column',
    marginTop: 10,
    height:'40%'
  },
  container: {
    paddingHorizontal: 8,
    flexDirection: 'column',
    marginTop: 15,
    flex: 1,
    

  },
  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    width: '99%',
    borderRadius: 10,
    paddingVertical: 5,
    paddingLeft: 5,
    paddingRight: 12,
    elevation: 1,
    borderTopEndRadius: 10,
  },

  contentIcon: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    marginBottom: -10,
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
    paddingBottom: 15,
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
    color: color.btnColor,
    fontSize: 16,
    fontWeight: 'bold',
  },
  userStyle: {
    color: color.btnColor,
  },
  modalHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  modalText: {
    color: color.btnColor,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 12,
  },
  modalBody: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  modalView: {
    borderRadius: 12,
    width: '70%',
    alignSelf: 'center',
    backgroundColor: color.white,
  },
  iconStyle: {
    fontSize: 55,
    color: color.btnColor,
    marginTop: -15,
  },
  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  loginBtn: {
    backgroundColor: color.purple,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    width: '40%',
  },
  loginText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: color.white,
  },
});
