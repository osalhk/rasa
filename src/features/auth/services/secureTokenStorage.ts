import * as SecureStore from 'expo-secure-store';
import type { Session } from '../types';

/**
 * Tokens are stored with expo-secure-store, which is backed by the iOS
 * Keychain and Android Keystore. They are never written to AsyncStorage.
 */
const ACCESS_TOKEN_KEY = 'rasa.accessToken';
const REFRESH_TOKEN_KEY = 'rasa.refreshToken';

export async function saveSession(session: Session): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, session.accessToken),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, session.refreshToken),
  ]);
}

export async function loadSession(): Promise<Session | null> {
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.getItemAsync(REFRESH_TOKEN_KEY),
  ]);
  return accessToken && refreshToken ? { accessToken, refreshToken } : null;
}

export async function clearSession(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
  ]);
}
