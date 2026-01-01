import { ActivityIndicator, View } from 'react-native';
import { inject, observer } from 'mobx-react';

import React from 'react';

const Loader = inject('store')(observer(({ store }) => {
  const { action } = store;
  if (!action.isLoading) {
    return <View />;
  }

  return (
    <View className="absolute top-[<0>] bottom-[<0>] right-[<0>] left-[<0>] w-full h-full">
      <View className="w-full h-full justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#0F6BCF" />
      </View>
    </View>
  );
}));

export default Loader;
