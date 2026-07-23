import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_LINKTREE_URL } from '../data/content';

interface ConfigContextType {
  linktreeUrl: string;
  setLinktreeUrl: (url: string) => void;
  redirectLinktree: () => void;
  isQuizOpen: boolean;
  setIsQuizOpen: (open: boolean) => void;
  isConfigOpen: boolean;
  setIsConfigOpen: (open: boolean) => void;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [linktreeUrl, setLinktreeUrlState] = useState<string>(() => {
    return localStorage.getItem('olaplex_linktree_url') || DEFAULT_LINKTREE_URL;
  });
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  const setLinktreeUrl = (url: string) => {
    setLinktreeUrlState(url);
    localStorage.setItem('olaplex_linktree_url', url);
  };

  const redirectLinktree = () => {
    window.open(linktreeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <ConfigContext.Provider value={{
      linktreeUrl,
      setLinktreeUrl,
      redirectLinktree,
      isQuizOpen,
      setIsQuizOpen,
      isConfigOpen,
      setIsConfigOpen
    }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};
