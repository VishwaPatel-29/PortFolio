import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const theme = isDark
    ? {
        bg: '#1F1720',
        secondBg: '#2A1F2C',
        text: '#F3D6E0',
        textSecondary: '#CFA3B6',
        accent: '#E08AA9',
        accentLight: '#E59AB5',
        accentDark: '#D67A99',
        cardBg: '#2A1F2C',
        border: '#4A3342',
        shadow: 'rgba(224, 138, 169, 0.25)',
      }
    : {
        bg: '#FDECEF',
        secondBg: '#FFF6F8',
        text: '#9D6381',
        textSecondary: '#6E4A5F',
        accent: '#C97A9B',
        accentLight: '#D48AA7',
        accentDark: '#BC6A8F',
        cardBg: '#FFF6F8',
        border: '#E8C7D3',
        shadow: 'rgba(201, 122, 155, 0.15)',
      };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);