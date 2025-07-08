import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Image, StyleSheet, Text } from 'react-native';
import NotificationHeader from '../../Component/NotificationHeader';
import color from '../../Assets/colors/colors';

const Notification = () => {
    const [data, setData] = useState([]);

    const Notifications = async () => {
        var myHeaders = new Headers();
        myHeaders.append('Cookie', 'PHPSESSID=r401kr29ocfrvv38emv2f0pcf0');

        var formdata = new FormData();
        formdata.append('userid', global.userid);

        var requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: formdata,
            redirect: 'follow',
        };

        await fetch(
            'https://fisdemoprojects.com/volmanNew/api/show-event-notification.php',
            requestOptions,
        )
            .then(response => response.json())
            .then(({ notifications }) => {
                console.log(notifications, 'NOTIFICATION');
                if (notifications) {
                    setData(notifications);
                }
            })
            .catch(error => console.log('error', error));
    };

    const updateNotification = async (id) => {
        var myHeaders = new Headers();
        myHeaders.append('Cookie', 'PHPSESSID=r401kr29ocfrvv38emv2f0pcf0');

        var formdata = new FormData();
        formdata.append('id', id);

        var requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: formdata,
            redirect: 'follow',
        };

        await fetch(
            'https://fisdemoprojects.com/volmanNew/api/update-notification-status.php',
            requestOptions,
        )
            .then(response => response.json())
            .then(result => {
                if (result.response_desc) {
                    Notifications();
                }
            })
            .catch(error => console.log('error', error));
    };

    useEffect(() => {
      Notifications();
  }, []);

  const ProductItem = ({ item }) => {
    const itemStyle = item.Unread === '1' ? styles.unreadItem : styles.readItem;

    return (
        <TouchableOpacity
            onPress={() => updateNotification(item.id)}
            style={[styles.productItem, itemStyle]} // Apply conditional style
        >
            <Image
                source={require('../../Assets/volunteer.jpeg')}
                resizeMode="cover"
                style={styles.productImage}
            />
            <View style={styles.productContent}>
                <View style={styles.productText}>
                    <Text style={styles.productName}>
                        {item.Notification || 'New Notification'}
                    </Text>
                    <Text style={styles.productTime}>
                        {item.Created_at || 'Just Now'}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};
  // Function to group notifications by date (if you have date info)
  const groupNotificationsByDate = (notifications) => {
      // ... (Logic to group notifications by date - if you have date info)
      // For now, we'll just return the notifications as is
      return notifications;
  };

  return (
      <View style={{ flex: 1 }}>
          <NotificationHeader Text="Notifications" />
          <View>
              <Text style={styles.todayText}>Today</Text>
              <FlatList
                  data={groupNotificationsByDate(data)} // Use grouped data here
                  keyExtractor={item => item.id.toString()}
                  renderItem={({ item }) => <ProductItem item={item} />}
              />
          </View>
      </View>
  );
};

export default Notification;

const styles = StyleSheet.create({
  productItem: {
      width: '100%',
      height: 95,
      flexDirection: 'row',
      backgroundColor: 'white',
      marginTop: 4,
      elevation: 3,
  },
  productImage: {
      width: '25%',
      height: 83,
      marginTop: 10,
  },
  productContent: {
      flexDirection: 'row',
      alignItems: 'center',
  },
  productText: {
      alignItems: 'flex-start', // Align text to the left
      justifyContent: 'center',
      flexDirection: 'column',
      width: '100%',
      paddingLeft: 10, // Add some padding
  },
  productName: {
      color: color.black, // Use black for the title
      fontSize: 16,
      fontWeight: 'bold',
  },
  productTime: {
      color: color.gray, // Use gray for the time
      fontSize: 14,
      marginTop: 5,
  },
  todayText: {
      color: color.linBotClr,
      fontSize: 20,
      fontWeight: 'bold',
      margin: 10,
  },
  readItem: {
    backgroundColor: 'white', // Default color for read notifications
},
unreadItem: {
    backgroundColor: '#e6f7e6', // light dark green color for unread notifications
},
});