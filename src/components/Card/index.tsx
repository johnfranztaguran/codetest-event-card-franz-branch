import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';

import { ComponentPropsType } from './types';

const Card = ({ event, onSelect }: ComponentPropsType) => {
  const [imageError, setImageError] = useState<boolean>(false);
  return (
    <>
      <View className="max-w-md m-[<5px>] mt-[<5px>] bg-white border border-gray-200 rounded-[<15px>] shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <View className="justify-center items-center">
          <Image
            className="rounded-t-[<15px>] w-full h-[<230>]"
            source={imageError ? require('../../assets/tailwind-default.jpg') : { uri: `${event.images[0]?.url}` }}
            alt=""
            onError={() => setImageError(true)}
          />
        </View>
        <View className="p-5">
          <View className="flex-row justify-between">
            <Text className="w-[<80%>] mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{event?.name}</Text>
            <Text className="w-[<20%>] h-[<20px>] self-center text-center bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-gray-700 dark:text-gray-300">{event.category}</Text>
          </View>
          <Text className="mb-3 font-normal text-gray-700 dark:text-gray-400">{event?.description}</Text>
          <TouchableOpacity
            onPress={() => onSelect(event)}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-green-500 rounded-lg hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          >
            <Text>View Details</Text>
          </TouchableOpacity>
        </View>
    </View>
    </>
  );
};

export default Card;
