// Reference note:
// useState (Meta Platforms, Inc., 2026e) keeps the menu in memory, useEffect (Meta Platforms, Inc.,
// 2026f) loads it once when the app starts, and the AsyncStorage guide (Expo, 2026a) showed me how
// to read the saved list. I kept all of this in one place so every screen sees the same menu.

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import { seedMenuItems } from '../data/seedMenuItems';
import type { MenuItem, MenuItemInput } from '../types';
import { loadStoredItems, saveStoredItems } from '../utils/storage';

export type FeedbackType = 'success' | 'error';

export interface Feedback {
  type: FeedbackType;
  text: string;
}

interface MenuContextValue {
  menuItems: MenuItem[];
  isLoading: boolean;
  feedback: Feedback | null;
  addMenuItem: (item: MenuItemInput) => void;
  updateMenuItem: (id: string, item: MenuItemInput) => void;
  deleteMenuItem: (id: string) => void;
  showFeedback: (text: string, type?: FeedbackType) => void;
  dismissFeedback: () => void;
}

const MenuContext = createContext<MenuContextValue | undefined>(undefined);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadMenu() {
      const storedItems = await loadStoredItems();

      if (!isMounted) {
        return;
      }

      if (storedItems === null) {
        // Nothing saved yet, so the chef starts with the seed menu and it gets stored straight away.
        setMenuItems(seedMenuItems);
        await saveStoredItems(seedMenuItems);
      } else {
        setMenuItems(storedItems);
      }

      if (isMounted) {
        setIsLoading(false);
      }
    }

    loadMenu();

    return () => {
      isMounted = false;
    };
  }, []);

  // I save in the background after every change so the screen updates immediately.
  async function saveChanges(nextItems: MenuItem[]) {
    try {
      await saveStoredItems(nextItems);
    } catch {
      showFeedback('Your changes could not be saved. Please try again.', 'error');
    }
  }

  function showFeedback(text: string, type: FeedbackType = 'success') {
    setFeedback({ type, text });
  }

  function dismissFeedback() {
    setFeedback(null);
  }

  // The banner closes on its own after a few seconds so it never blocks the screen.
  useEffect(() => {
    if (feedback === null) {
      return;
    }

    const timer = setTimeout(() => setFeedback(null), 3500);

    return () => clearTimeout(timer);
  }, [feedback]);

  function addMenuItem(item: MenuItemInput) {
    const newItem: MenuItem = { ...item, id: `dish-${Date.now()}` };
    const nextItems = [...menuItems, newItem];

    setMenuItems(nextItems);
    saveChanges(nextItems);
    showFeedback(`${item.dishName} was added to the menu.`);
  }

  function updateMenuItem(id: string, item: MenuItemInput) {
    const nextItems = menuItems.map((menuItem) =>
      menuItem.id === id ? { ...menuItem, ...item } : menuItem
    );

    setMenuItems(nextItems);
    saveChanges(nextItems);
    showFeedback(`${item.dishName} was updated.`);
  }

  function deleteMenuItem(id: string) {
    const dishToDelete = menuItems.find((menuItem) => menuItem.id === id);
    const nextItems = menuItems.filter((menuItem) => menuItem.id !== id);

    setMenuItems(nextItems);
    saveChanges(nextItems);

    if (dishToDelete !== undefined) {
      showFeedback(`${dishToDelete.dishName} was deleted.`);
    }
  }

  const value: MenuContextValue = {
    menuItems,
    isLoading,
    feedback,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    showFeedback,
    dismissFeedback,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu(): MenuContextValue {
  const context = useContext(MenuContext);

  if (context === undefined) {
    throw new Error('useMenu must be used inside a MenuProvider');
  }

  return context;
}
