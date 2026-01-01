import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import {
  StyleSheet,
  View,
} from 'react-native';
import { inject, observer } from 'mobx-react';

import React from 'react';

const EventLocation = inject('store')(observer(({
  store,
}) => {
  const { action } = store;

  const setCoords = () => {
    let lng; let lat;
    if (action.selectedEvent.location.coordinates === null) {
      lat = action.userData.coord?.lat;
      lng = action.userData.coord?.lng;
    } else {
      lat = action.selectedEvent.location.coordinates?.lat;
      lng = action.selectedEvent.location.coordinates?.lng;
    }
    return {
      lng,
      lat,
    };
  };

  return (
    <View className="h-full w-full flex justify-end items-center">
     <MapView
       provider={PROVIDER_GOOGLE} // remove if not using Google Maps
      style={StyleSheet.absoluteFillObject}
       region={{
         latitude: parseFloat(setCoords().lat),
         longitude: parseFloat(setCoords().lng),
         latitudeDelta: 0.015,
         longitudeDelta: 0.0121,
       }}
       onMapLoaded={() => action.setLoadingAction(false)}
     >
      <Marker
        key={action.selectedEvent.id}
        coordinate={{
          latitude: parseFloat(setCoords().lat),
          longitude: parseFloat(setCoords().lng),
        }}
        title={action.selectedEvent.venue}
        // description={selectedEvent.description}
      />
     </MapView>
   </View>
  );
}));

export default EventLocation;
