import AsyncStorage from '@react-native-async-storage/async-storage';
// Mock API service
// This file should be implemented by the candidate to fetch data from the mock JSON files
import { storeInstance as store } from '../store/RootStore';

export async function getMockData() {
  store.action.setLoadingAction(true);
  try {
    // Assume this is api fetch
    // ex: const ticketmasterData = await fetch('/mock-data/ticketmaster.json').then(res => res.json());
    const foursquare = await import('../../mock-data/foursquare.json');
    const ticketmaster = await import('../../mock-data/ticketmaster.json');
    const yelp = await import('../../mock-data/yelp.json');

    const result = await {
      foursquare,
      ticketmaster,
      yelp,
    };
    store.action.setLoadingAction(false);
    return result;
  } catch (error) {
    store.action.setErrorMsgAction({description: String(error)});
    store.action.setModalAction(true);
    console.error('Error fetching of data:', error);
    throw error;
  }
}

export const setLocalStorage = async (key: string, value: any) => {
  try {
    const existingData = await getLocalStorage(key);
    existingData.push(value);
    const jsonValue = JSON.stringify(existingData);
    await AsyncStorage.setItem(key, jsonValue);
    console.log('Data stored successfully!');
  } catch (e) {
    console.error('Error storing data:', e);
  }
};

export const getLocalStorage = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error retrieving data:', e);
  }
};

