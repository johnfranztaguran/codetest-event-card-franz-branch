import {
  TextInput as InputText,
  Text,
  View,
} from 'react-native';

import { ComponentPropsType } from './types';
import React from 'react';

const TextInput = ({ title, placeholder, idx }: ComponentPropsType) => {
  return (
    <View>
      <Text className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">{title}</Text>
      <InputText
        id={idx}
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder={placeholder}
        editable={false}
      />
    </View>
  );
};

export default TextInput;
