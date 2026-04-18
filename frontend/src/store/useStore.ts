import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const customStorage = {
  getItem: async (name: string) => {
    if (Platform.OS === 'web') {
      const value = window.localStorage.getItem(name);
      return value ? JSON.parse(value) : null;
    }
    const value = await AsyncStorage.getItem(name);
    return value ? JSON.parse(value) : null;
  },
  setItem: async (name: string, value: any) => {
    if (Platform.OS === 'web') {
      window.localStorage.setItem(name, JSON.stringify(value));
      return;
    }
    await AsyncStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: async (name: string) => {
    if (Platform.OS === 'web') {
      window.localStorage.removeItem(name);
      return;
    }
    await AsyncStorage.removeItem(name);
  },
};

interface AppState {
  xp: number;
  addXp: (amount: number) => void;
  level: number;
  dailyQuizComplete: boolean;
  setDailyQuizComplete: (status: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      xp: 0,
      level: 1,
      dailyQuizComplete: false,
      addXp: (amount) => set((state) => ({ 
        xp: state.xp + amount,
        level: Math.floor((state.xp + amount) / 1000) + 1
      })),
      setDailyQuizComplete: (status) => set({ dailyQuizComplete: status }),
    }),
    {
      name: 'vocab-master-storage',
      storage: createJSONStorage(() => ({
        getItem: async (name) => {
          const value = await customStorage.getItem(name);
          return typeof value === 'string' ? value : JSON.stringify(value);
        },
        setItem: (name, value) => customStorage.setItem(name, JSON.parse(value)),
        removeItem: (name) => customStorage.removeItem(name),
      })),
    }
  )
);
