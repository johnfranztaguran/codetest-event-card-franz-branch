import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { inject, observer } from 'mobx-react';

import React from 'react';
import { navigate } from '../../navigation/navigation';

const ErrorModal = inject('store')(observer(({ store }) => {
  const { action } = store;
  if (!action.isModal) {
    return <View />;
  }

  const handleEmptyCoordMap = () => {
    action.setLoadingAction(true);
    action.setModalAction(false);
    navigate('EventLocation');
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={action.isModal}
    >
      <View className="justify-center items-center flex-[<1>] bg-[<rgba(0,0,0,0.5)>]">
        <View
          className="m-5 bg-white rounded-xl p-5 flex items-center shadow-md h-55"
        >
          <View className="justify-between">
            <View>
              <Text className="mb-[<30>] text-center text-red-500 text-xl">{action.modalObj.title}</Text>
            </View>
            <View>
              <Text className="mb-[<30>] text-center">{action.modalObj.description}</Text>
            </View>
          </View>
          <View className="flex-row">
            {action.modalObj.btnLabel.length > 0 && (
              <TouchableOpacity
                className="w-[100] mr-[<10>] rounded-[10px] p-[10px] shadow-md bg-[#2196F3]"
                onPress={() => {
                  handleEmptyCoordMap();
                }}>
                <Text className="text-center">{action.modalObj.btnLabel}</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              className="w-[100] rounded-[10px] p-[10px] shadow-md bg-[#324555]"
              onPress={() => {
                action.setModalAction(false);
                action.setLoadingAction(false);
              }}>
              <Text className="text-center">{action.modalObj.btnLabel.length === 0 ? 'Okay' : 'Cancel'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}));

export default ErrorModal;
