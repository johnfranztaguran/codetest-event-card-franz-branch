import './global.css';

import {PermissionsAndroid, Platform, StatusBar} from 'react-native';
import React, { useEffect } from 'react';
import {TransitionSpecs, createStackNavigator} from '@react-navigation/stack';
import {isReadyNavigationRef, navigationRef} from './src/navigation/navigation';

import CalendarEvent from './src/screens/CalendarEvent';
import ErrorModal from './src/components/ErrorModal';
import EventDetails from './src/screens/EventDetails';
import EventLocation from './src/screens/EventLocation';
import Geolocation from 'react-native-geolocation-service';
import GeolocationIOS from '@react-native-community/geolocation';
import HomeScreen from './src/screens/HomeScreen';
import Loading from './src/components/Loader';
import {NavigationContainer} from '@react-navigation/native';
import { Provider } from 'mobx-react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import { storeInstance } from './src/store/RootStore';

// Define the type for our stack navigator
type RootStackParamList = {
  Home: undefined;
  EventDetails: undefined;
  EventLocation: undefined;
  CalendarEvent: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const App = (): React.JSX.Element => {

  const locationPermissionHandler = () => {
    if (Platform.OS === 'android') {
      PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ).then(result => {
        if (!result) {
          PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          ).then(response => {
            if (response === 'granted') {
              storeInstance.action.userDataAction({
                permission: true,
              });
              watchPosition();
            } else {
              storeInstance.action.userDataAction({
                permission: false,
              });
            }
          });
        } else {
          storeInstance.action.userDataAction({
            permission: true,
          });
          watchPosition();
        }
      });
    } else {
      GeolocationIOS.requestAuthorization(() => {
        watchPosition();
      });
    }
  };

  const watchPosition = () => {
    if (Platform.OS === 'android') {
      Geolocation.watchPosition(
        position => {
          storeInstance.action.userDataAction({
            coord: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
        },
        error => {
          console.error('Error: ', error);
        },
        { enableHighAccuracy: true },
      );
    } else {
      GeolocationIOS.watchPosition(
        position => {
          if (position && position.coords && position.coords.latitude && position.coords.latitude !== null || undefined) {
            storeInstance.action.userDataAction({
              permission: true,
              coord: {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
              },
            });
          }
        },
        error => console.log('error', error),
        {enableHighAccuracy: true, timeout: 20000, maximumAge: 1000},
      );
    }
  };

  useEffect(() => {
    if (storeInstance.action.userData.granted === false) {
      locationPermissionHandler();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeInstance.action.userData.granted]);

  return (
    <Provider store={storeInstance}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <NavigationContainer
          ref={navigationRef}
          onReady={() => {
            isReadyNavigationRef.current = true;
          }}
        >
          <Stack.Navigator
            screenOptions={{
              gestureDirection: 'horizontal',
              transitionSpec: {
                open: TransitionSpecs.TransitionIOSSpec,
                close: TransitionSpecs.TransitionIOSSpec,
              },
              headerBackButtonDisplayMode: 'minimal',
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{
                title: 'Events Around',
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            />
            <Stack.Screen
              name="EventDetails"
              component={EventDetails}
              options={{
                title: 'Event Details',
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            />
            <Stack.Screen
              name="EventLocation"
              component={EventLocation}
              options={{
                title: 'Event Location',
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            />
            <Stack.Screen
              name="CalendarEvent"
              component={CalendarEvent}
              options={{
                title: 'Calendar Event',
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
        <Loading />
        <ErrorModal />
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;
