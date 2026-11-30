import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Small JSON wrapper around AsyncStorage for non-sensitive data
 * (favourites, settings). Auth tokens never go here: see secureTokenStorage.
 */
export async function loadJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function saveJson(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export const storageKeys = {
  favourites: 'rasa/favourites',
  settings: 'rasa/settings',
} as const;
