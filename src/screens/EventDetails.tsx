/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, {
  useEffect,
  useState,
} from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getLocalStorage, setLocalStorage } from '../services/apiService';
import { inject, observer } from 'mobx-react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import TextInput from '../components/TextInput';

const EventDetails = inject('store')(observer(({
  store,
  navigation,
}) => {
  const { action } = store;
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [favId, setFavId] = useState([]);
  const [alreadyAdded, setAlreadyAdded] = useState(false);

  const fetchData = async () => {
    try {
      const data = await getLocalStorage('favorites');
      if (data) {
        setFavoriteItems(data);
        const getIds = data.map((item: any) => item.id);
        setFavId(getIds);
        const checkFav = getIds.includes(String(action.selectedEvent.id));
        setAlreadyAdded(checkFav);
      } else {
        action.setModalAction(true);
        action.setErrorMsgAction({
          description: 'No data found or error occurred.',
        });
      }
    } catch (err) {
      console.error('Error: ', err);
      action.setModalAction(true);
      action.setErrorMsgAction({
        description: err,
      });
    }
  };

  const removeFavorite = async () => {
    try {
      const data = await getLocalStorage('favorites');
      const newData = data.filter((item: any) => item.id !== action.selectedEvent.id);
      const jsonValue = JSON.stringify(newData);
      await AsyncStorage.setItem('favorites', jsonValue);
    } catch (err) {
      console.error('Error: ', err);
      action.setModalAction(true);
      action.setErrorMsgAction({
        description: err,
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchData();
  }, [action.isLoading]);

  const handleAddRemoveFavorite = () => {
    action.setLoadingAction(true);
    if (alreadyAdded) {
      removeFavorite();
    } else {
      setLocalStorage('favorites', action.selectedEvent);
    }
    setTimeout(() => {
      action.setLoadingAction(false);
    }, 1000);
  };

  const displayCoords = () => {
    let strVal = '';
    if (action.selectedEvent.location.coordinates === null) {
      strVal = 'null';
    } else {
      strVal = `lat: ${action.selectedEvent.location.coordinates?.lat === null ? 'null' : action.selectedEvent.location.coordinates?.lat}, long: ${action.selectedEvent.location.coordinates?.lng === null ? 'null' : action.selectedEvent.location.coordinates?.lng}`;
    }
    return strVal;
  };

  const onPressMapLoc = () => {
    if (action.selectedEvent.location.coordinates === null) {
      action.setModalAction(true);
      action.setErrorMsgAction({
        description: 'The event coordinates are empty, we will navigate you to your current loc. Are you sure want to continue?',
        btnLabel: 'Okay',
        title: 'Coordinates Empty',
      });
    } else {
      action.setLoadingAction(true);
      navigation.navigate('EventLocation');
    }
  };

  const favoriteColor = {
    green: 'bg-green-700 hover:bg-green-800 focus:ring-green-300 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800',
    gray: 'bg-gray-700 hover:bg-gray-800 focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800',
  };
  const colorStr = alreadyAdded ? 'gray' : 'green';

  return (
    <SafeAreaView className="flex-1 bg-white">
      <TouchableOpacity
        onPress={() => navigation.navigate('CalendarEvent')}
        className="h-[<30>] w-full justify-center bg-pink-100 text-pink-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-pink-900 dark:text-pink-300">
        <Text className="text-center text-xs">Mark To Calendar</Text>
      </TouchableOpacity>
      <ScrollView>
        <View className="grid gap-6 mb-6 m-6 md:grid-cols-2">
          <TextInput
           idx="eventName"
           placeholder={action.selectedEvent.name}
           title="Event Name"
          />
          <TextInput
           idx="venue"
           placeholder={action.selectedEvent.location?.venue}
           title="Venue"
          />
          <TextInput
           idx="price"
           placeholder={action.selectedEvent.price.display}
           title="Price"
          />
          <TextInput
           idx="startDate"
           placeholder={action.selectedEvent.time}
           title="Start Date"
          />
          <TextInput
           idx="coordinates"
           placeholder={displayCoords()}
           title="Coordinates"
          />
          <TextInput
           idx="address"
           placeholder={action.selectedEvent.location.address}
           title="Address"
          />
          <TextInput
           idx="city"
           placeholder={action.selectedEvent.location?.city}
           title="City"
          />
          <TextInput
           idx="state"
           placeholder={action.selectedEvent.location?.state}
           title="State"
          />
          <TextInput
           idx="country"
           placeholder={action.selectedEvent.location?.country}
           title="Country"
          />
          <TextInput
           idx="category"
           placeholder={action.selectedEvent.category}
           title="Category"
          />
          <TextInput
           idx="rating"
           placeholder={action.selectedEvent.rating}
           title="Rating"
          />
          <TextInput
           idx="distance"
           placeholder={action.selectedEvent.distance}
           title="Distance"
          />
          <TextInput
           idx="timezone"
           placeholder={action.selectedEvent.timezone}
           title="Timezone"
          />
          <TouchableOpacity
            onPress={() => {
              onPressMapLoc();
            }}
            className="bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            <Text className="text-white text-center block mb-2 text-xl font-medium text-gray-900 dark:text-white">Map Location</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleAddRemoveFavorite();
            }}
            // disabled={alreadyAdded}
            className={`${favoriteColor[colorStr]}focus:ring-4 focus:outline-none font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center`}
          >
            <Text className="text-white text-center block mb-2 text-xl font-medium text-gray-900 dark:text-white">{alreadyAdded ? 'Remove Favorite' : 'Add Favorite'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}));

export default EventDetails;
