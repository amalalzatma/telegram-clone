
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'telegram_chats_data_v2';

export async function saveChatData(data: {
  chats: any[];
  messagesByChat: {
    [key: string]: {
      id: string;
      text: string;
      time: string;
      sender: string;
    }[];
  };
}) {
  try {
    const jsonData = JSON.stringify(data);

    await AsyncStorage.setItem(STORAGE_KEY, jsonData);
  } catch (error) {
    console.log('Error saving chat data:', error);
  }
}

export async function loadChatData() {
  try {
    const jsonData = await AsyncStorage.getItem(STORAGE_KEY);

    if (jsonData !== null) {
      return JSON.parse(jsonData);
    }

    return null;
  } catch (error) {
    console.log('Error loading chat data:', error);
    return null;
  }
}
