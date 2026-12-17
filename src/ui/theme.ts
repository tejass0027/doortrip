import { createContext, createElement, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Platform, useColorScheme } from 'react-native';

const light = {
  ground: '#F4F3EF',
  card: '#FFFFFF',
  ink: '#15171C',
  inkSoft: '#4A4F5C',
  muted: '#5B6070',
  line: '#E3E1DA',
  /** Filled buttons and chips, and what is written on them. */
  solid: '#15171C',
  onSolid: '#FFFFFF',
  header: '#15171C',
  headerBtn: '#262931',
  headerLine: '#3A3E48',
  headerSub: '#C4C8D0',
  local: '#3B6FF0',
  localSoft: '#E4EBFE',
  blue: '#1D4ED8',
  orange: '#C2410C',
  purple: '#6D28D9',
  teal: '#0F766E',
  waitSoft: '#EEEBE3',
  waitStripe: '#CFCBC0',
};

export type Colors = typeof light;

const dark: Colors = {
  ground: '#0F1115',
  card: '#1A1D23',
  ink: '#F1F2F4',
  inkSoft: '#C3C7D1',
  muted: '#9AA0AE',
  line: '#2F333D',
  solid: '#F1F2F4',
  onSolid: '#15171C',
  header: '#000000',
  headerBtn: '#262931',
  headerLine: '#3A3E48',
  headerSub: '#C4C8D0',
  local: '#5B8CFF',
  localSoft: '#1E2A4A',
  blue: '#8AB0FF',
  orange: '#FB923C',
  purple: '#B79CFF',
  teal: '#2DD4BF',
  waitSoft: '#262931',
  waitStripe: '#454A57',
};

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  display: 'SpaceGrotesk_700Bold',
  displaySemi: 'SpaceGrotesk_600SemiBold',
};

export const profileStyle = (c: Colors) => ({
  fast: { tag: 'ROCKET RUN', badge: 'Fast, no luxury', color: c.solid },
  cheap: { tag: 'POCKET SAVER', badge: 'Lowest price', color: c.orange },
  saver: { tag: 'SMART SAVER', badge: 'Cheaper flight', color: c.teal },
  bus: { tag: 'NIGHT RIDER', badge: 'Intercity bus', color: c.teal },
  middle: { tag: 'SWEET SPOT', badge: 'Best balance', color: c.blue },
  luxury: { tag: 'ROYAL RIDE', badge: 'Fast + luxury', color: c.purple },
});

const ThemeContext = createContext({ dark: false, colors: light, toggle: () => {} });
const KEY = 'doortrip-theme';
const canStore = () => Platform.OS === 'web' && typeof localStorage !== 'undefined';

/** Follows the device setting until the person picks one. The web remembers the pick. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [choice, setChoice] = useState<'light' | 'dark' | null>(null);

  useEffect(() => {
    const saved = canStore() ? localStorage.getItem(KEY) : null;
    if (saved === 'light' || saved === 'dark') setChoice(saved);
  }, []);

  const isDark = (choice ?? system) === 'dark';
  const value = useMemo(() => ({
    dark: isDark,
    colors: isDark ? dark : light,
    toggle: () => {
      const next = isDark ? 'light' : 'dark';
      setChoice(next);
      if (canStore()) localStorage.setItem(KEY, next);
    },
  }), [isDark]);

  return createElement(ThemeContext.Provider, { value }, children);
}

export const useTheme = () => useContext(ThemeContext);

/** The current colours, plus a screen's styles built from them. */
export function useThemed<T>(makeStyles: (c: Colors) => T) {
  const theme = useTheme();
  const s = useMemo(() => makeStyles(theme.colors), [makeStyles, theme.colors]);
  return { ...theme, s };
}
