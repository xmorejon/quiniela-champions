import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the shape of the context value
interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
}

// Create the context with a default undefined value
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Create the LanguageProvider component
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  // Use useState to manage the language state
  const [language, setLanguage] = useState<string>('ca'); // Default language is Catalan

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to consume the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};