/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useState} from 'react';
import { inject, observer } from 'mobx-react';

import {Calendar} from 'react-native-calendars';
import {
  View,
} from 'react-native';

const CalendarEvent = inject('store')(observer(({ store }) => {
  const { action } = store;

  const [selectedDates, setSelectedDates] = useState({});

  const handleDayPress = (day: any) => {
    const newSelectedDates = { ...selectedDates };
    if (newSelectedDates[day.dateString]) {
      // If already selected, deselect it
      delete newSelectedDates[day.dateString];
    } else {
      // If not selected, select and mark it
      newSelectedDates[day.dateString] = {
        selected: true,
        marked: true,
        // disableTouchEvent: true,
        dotColor: 'red',
      };
    }
    setSelectedDates(newSelectedDates);
  };

  return (
    <View className="bg-transparent">
      <Calendar
        onDayPress={(day) => {
          handleDayPress(day);
        }}
        markedDates={selectedDates}
      />
    </View>
  );
}));

export default CalendarEvent;
