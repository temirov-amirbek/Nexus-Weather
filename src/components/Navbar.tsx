import React, { useState, useEffect } from 'react';
import { Search, Globe, Sun, Moon, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useWeatherStore } from '../store/useWeatherStore';
import { searchCities } from '../services/weatherApi';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Navbar: React.FC<{ onSearch: (lat: number, lon: number, name: string) => void }> = ({ onSearch }) => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme, language, setLanguage, recentCities } = useWeatherStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (query.length > 2) {
      const timer = setTimeout(async () => {
        const data = await searchCities(query);
        setResults(data);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelect = (lat: number, lon: number, name: string) => {
    onSearch(lat, lon, name);
    setQuery('');
    setResults([]);
    setIsSearching(false);
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLanguage(lng as any);
  };

  return (
    <nav className="flex items-center justify-between px-8 py-6 bg-white/5 border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-white/10 p-1">
          <img src="/logo.png" alt="Nexus Logo" className="w-full h-full object-contain" />
        </div>
        <h1 className="text-xl font-bold tracking-tight uppercase text-white">
          Nexus <span className="text-indigo-400">Weather</span>
        </h1>
      </div>

      <div className="flex-1 max-w-md mx-8 relative">
        <div className="relative group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsSearching(true)}
            placeholder={t('searchCity')}
            className="w-full bg-white/10 border border-white/20 rounded-full py-2 px-10 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all uppercase tracking-tight"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        </div>

        <AnimatePresence>
          {isSearching && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full left-0 right-0 mt-3 bg-[#1e293b] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
            >
              {query.length > 2 ? (
                results.length > 0 ? (
                  results.map((city, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelect(city.lat, city.lon, city.name)}
                      className="w-full px-4 py-3 text-left hover:bg-white/5 transition-colors flex flex-col border-b border-white/5 last:border-0"
                    >
                      <span className="font-medium text-white">{city.name}</span>
                      <span className="text-xs text-white/40 uppercase tracking-widest">
                        {city.state ? `${city.state}, ` : ''}{city.country}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-white/40">{t('loading')}</div>
                )
              ) : recentCities.length > 0 ? (
                <div>
                  <div className="px-4 py-2 text-[10px] uppercase font-bold text-white/30 tracking-widest border-b border-white/5">
                    {t('lastSearched')}
                  </div>
                  {recentCities.map((city, idx) => (
                    <button
                      key={idx}
                      className="w-full px-4 py-3 text-left hover:bg-white/5 text-white/60 hover:text-white transition-colors flex items-center gap-2"
                      onClick={async () => {
                         const data = await searchCities(city);
                         if (data.length > 0) handleSelect(data[0].lat, data[0].lon, data[0].name);
                      }}
                    >
                      <Search className="w-3 h-3" />
                      <span className="text-sm font-medium">{city}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex bg-white/10 rounded-full p-1 border border-white/5">
          {['uz', 'en', 'ru'].map((lng) => (
            <button
              key={lng}
              onClick={() => changeLanguage(lng)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-bold uppercase transition-all tracking-widest",
                language === lng ? "bg-indigo-500 text-white" : "text-white/40 hover:text-white"
              )}
            >
              {lng}
            </button>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all border border-white/10"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>

      {isSearching && (
        <div
          className="fixed inset-0 -z-10"
          onClick={() => setIsSearching(false)}
        />
      )}
    </nav>
  );
};
