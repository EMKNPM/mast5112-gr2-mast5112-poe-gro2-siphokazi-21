// Reference note:
// The Expo AsyncStorage page (Expo, 2026a) showed me the getItem and setItem calls. The menu is
// saved as one JSON string under a single key, so it is on the phone again when the app reopens.

import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEY } from '../constants';
import type { MenuItem } from '../types';

// Returns null when nothing has been saved yet, which tells the app to load the seed menu.
export async function loadStoredItems(): Promise<MenuItem[] | null> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);

    if (saved === null) {
      return null;
    }

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return null;
    }

    return parsed as MenuItem[];
  } catch {
    // If the saved text is broken I would rather start again with the seed data than crash.
    return null;
  }
}

export async function saveStoredItems(items: MenuItem[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}
