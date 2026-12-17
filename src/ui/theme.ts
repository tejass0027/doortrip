export const colors = {
  ground: '#F4F3EF',
  card: '#FFFFFF',
  ink: '#15171C',
  inkSoft: '#4A4F5C',
  muted: '#5B6070',
  line: '#E3E1DA',
  headerBtn: '#262931',
  headerLine: '#3A3E48',
  headerSub: '#C4C8D0',
  local: '#3B6FF0',
  localSoft: '#E4EBFE',
  blue: '#1D4ED8',
  orange: '#C2410C',
  purple: '#6D28D9',
  waitSoft: '#EEEBE3',
  waitStripe: '#CFCBC0',
};

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  display: 'SpaceGrotesk_700Bold',
  displaySemi: 'SpaceGrotesk_600SemiBold',
};

export const PROFILE_STYLE = {
  fast: { tag: 'ROCKET RUN', badge: 'Fast, no luxury', color: colors.ink },
  cheap: { tag: 'POCKET SAVER', badge: 'Lowest price', color: colors.orange },
  middle: { tag: 'SWEET SPOT', badge: 'Best balance', color: colors.blue },
  luxury: { tag: 'ROYAL RIDE', badge: 'Fast + luxury', color: colors.purple },
} as const;
