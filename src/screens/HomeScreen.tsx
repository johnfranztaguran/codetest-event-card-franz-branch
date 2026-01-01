/* eslint-disable react-hooks/exhaustive-deps */
import * as RNLocalize from 'react-native-localize';

import {
  FlatList,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {
  useCallback,
  useEffect,
  useState,
} from 'react';
import { inject, observer } from 'mobx-react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Card from '../components/Card';
import { getLocalStorage } from '../services/apiService';
import i18n from '../translation/i18n';
import { staticCategories } from '../utils/constants';
import { useTranslation } from 'react-i18next';

const HomeScreen = inject('store')(observer(({ store, navigation }) => {
  const { t } = useTranslation();
  const { events, action } = store;
  const [selectedCategory, setSelectedCategory] = useState(['All']);
  const [isUsed, setIsUsed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [defLang, setDefLang] = useState('en');
  const [favoriteItems, setFavoriteItems] = useState([]);

  useEffect(() => {
    events.setTransformDataEvents();
    fetchData();
  }, []);

  useEffect(() => {
    // Set the initial language based on device locale
    // we comment this for now
    const locale = RNLocalize.getLocales()[0].languageCode;
    console.log(locale);
    // i18n.changeLanguage(locale);

    i18n.changeLanguage(defLang);
  }, [defLang]);

  const fetchData = async () => {
    try {
      const data = await getLocalStorage('favorites');
      if (data) {
        setFavoriteItems(data);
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

  useEffect(() => {
    fetchData();
  }, [action.isLoading]);

  useEffect(() => {
    if (isUsed) {
      action.handleSelectedCategory(selectedCategory);
    }
  }, [selectedCategory]);


  const handlePullRefresh = useCallback(async () => {
    setRefreshing(true);
    // ------condition-----
    // check local storage or current data and compare to fresh fetched data if its the same on the time you set (debouncing fetching)
    // for now let just fetch data every time user pull's the list
    events.setTransformDataEvents();
    setSelectedCategory(['All']);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [events]);

  const handleSelectedCategory = (selected: any) => {
    setIsUsed(true);
    if (selected === 'All') {
      setSelectedCategory(['All']);
    } else if (selected === 'Favorites') {
      setSelectedCategory(['Favorites']);
    } else {
      setSelectedCategory(prevStrings => {
        let newPrevStr = prevStrings;
        if (prevStrings.includes('All')) {
          const filterStr = prevStrings.filter(str => str !== 'All');
          newPrevStr = filterStr;
        }
        if (prevStrings.includes('Favorites')) {
          const filterStr = prevStrings.filter(str => str !== 'Favorites');
          newPrevStr = filterStr;
        }
        // checks if category exist
        const doesExist = newPrevStr.indexOf(selected);
        if (doesExist > -1) {
          // remove existing string
          let removeStr;
          removeStr = newPrevStr.filter(str => str !== selected);
          if (removeStr.length === 0) {
            return ['All'];
          }
          return removeStr;
        } else {
          // add str
          return [...newPrevStr, selected];
        }
      });
    }
  };

  const handleSelectedEvent = (selected: any) => {
    action.selectedEventAction(selected);
    navigation.navigate('EventDetails', {
      fromScreen: 'Home',
    });
  };

  // const emptyEventsTemplate = () => {
  //   return (
  //     <View style={styles.emptyState}>
  //       <Text style={styles.emptyStateText}>No events found</Text>
  //     </View>
  //   );
  // };

  // I add this for you test the language working
  const testChangeLanguage = () => {
    if (defLang === 'en') {
      setDefLang('jp');
    } else {
      setDefLang('en');
    }
  };

  const selectedColor = {
    blue: 'bg-blue-100 text-blue-800 dark:text-blue-400 border border-blue-400',
    gray: 'bg-gray-100 text-gray-800 dark:text-gray-400 border border-gray-400',
  };

  const handleAddRemoveFavorite = async () => {
    action.setLoadingAction(true);
    try {
      await AsyncStorage.clear();
      setSelectedCategory(['All']);
    } catch(err) {
      console.error('Error: ', err);
      action.setModalAction(true);
      action.setErrorMsgAction({
        description: err,
      });
    }
    setTimeout(() => {
      action.setLoadingAction(false);
    }, 1000);
  };

  const countData = () => {
    let result;
    if (selectedCategory[0] === 'Favorites') {
      result = favoriteItems.length;
    } else {
      result = events.events.length;
    }
    return result;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <ScrollView
          className="max-h-[<40px>]"
          horizontal={true}
        >
          <View className="flex-row h-[<30px>] mb-[<20>]">
            {staticCategories.map((category, index) => {
              const isStr = selectedCategory.includes(category.name);
              const colorStr = isStr ? 'blue' : 'gray';
              return (
                <TouchableOpacity
                  onPress={() => handleSelectedCategory(category.name)}
                  key={index}
                  className={`${selectedColor[colorStr]} text-center justify-center  text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-gray-700`}
                >
                  <Text>
                    {`${t(category.name)}${isStr ? `-${countData()}` : ''}`}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
        {selectedCategory[0] === 'Favorites' && favoriteItems.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No Favorites Added</Text>
          </View>
        )}
        {!events?.events && !events?.events?.length ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No events found</Text>
          </View>
        ) : (
          <FlatList
            data={selectedCategory[0] === 'Favorites' ? favoriteItems : events.events}
            renderItem={({item}) => (
              <Card
                event={item}
                onSelect={handleSelectedEvent}
              />
            )}
            keyExtractor={item => item.id}
            refreshControl={
              <RefreshControl
                enabled={true}
                refreshing={refreshing}
                onRefresh={handlePullRefresh}
              />
            }
            // ListEmptyComponent={emptyEventsTemplate()}
          />
        )}
        {selectedCategory[0] === 'Favorites' && (
          <TouchableOpacity
            className="w-full mt-[<15>] rounded-[10px] p-[10px] shadow-md bg-[#189749]"
            onPress={() => {
              handleAddRemoveFavorite();
            }}>
            <Text className="text-center">{`${favoriteItems.length === 0 ? 'Select Event & Add as Favorite' : 'Remove All Favorites'}`}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          className="w-full mr-[<5>] mt-[<15>] rounded-[10px] p-[10px] shadow-md bg-[#2196F3]"
          onPress={() => {
            testChangeLanguage();
          }}>
          <Text className="text-center">{t('ChangeLanguage')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}));

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 24,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#888888',
  },
});

export default HomeScreen;
