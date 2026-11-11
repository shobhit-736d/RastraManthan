import React, { createContext, useContext, useState, useEffect } from 'react';
import { hi } from '../data/translations/hi';
import { en } from '../data/translations/en';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    // Check path or localStorage
    const saved = localStorage.getItem('rm_language');
    if (saved && (saved === 'hi' || saved === 'en')) return saved;
    return 'hi'; // Default Hindi-first
  });

  const setLanguage = (newLang) => {
    if (newLang === 'hi' || newLang === 'en') {
      setLangState(newLang);
      localStorage.setItem('rm_language', newLang);
      document.documentElement.lang = newLang;
    }
  };

  const toggleLanguage = () => {
    const nextLang = lang === 'hi' ? 'en' : 'hi';
    setLanguage(nextLang);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Nested translation helper: t('sections.leadStory')
  const t = (path, fallback = '') => {
    const dictionary = lang === 'hi' ? hi : en;
    const parts = path.split('.');
    let current = dictionary;

    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        return fallback || path;
      }
    }

    return current || fallback || path;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

