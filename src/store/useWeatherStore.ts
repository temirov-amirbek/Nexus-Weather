import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WeatherData, Language, Theme } from '../types/weather';

interface WeatherStore {
  weatherData: WeatherData | null;
  setWeatherData: (data: WeatherData | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  recentCities: string[];
  addRecentCity: (city: string) => void;
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useWeatherStore = create<WeatherStore>()(
  persist(
    (set) => ({
      weatherData: null,
      setWeatherData: (data) => set({ weatherData: data }),
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
      error: null,
      setError: (error) => set({ error }),
      recentCities: [],
      addRecentCity: (city) =>
        set((state) => ({
          recentCities: [city, ...state.recentCities.filter((c) => c !== city)].slice(0, 5),
        })),
      theme: 'light',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      language: 'uz',
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'weather-storage',
      partialize: (state) => ({
        recentCities: state.recentCities,
        theme: state.theme,
        language: state.language,
      }),
    }
  )
);
