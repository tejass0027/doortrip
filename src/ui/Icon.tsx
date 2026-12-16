import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { LegKind } from '@/engine/types';

export type IconName =
  | 'car' | 'plane' | 'train' | 'bus' | 'clock' | 'pin' | 'walk'
  | 'back' | 'chevronDown' | 'chevronRight' | 'arrowRight' | 'external' | 'swap' | 'calendar';

export const iconForLeg = (k: LegKind): IconName =>
  ({ cab: 'car', auto: 'car', walk: 'walk', bus: 'bus', metro: 'train', local_train: 'train', flight: 'plane', train: 'train', buffer: 'clock' } as const)[k];

export function Icon({ name, size = 18, color = '#15171C', strokeWidth = 1.9 }: {
  name: IconName; size?: number; color?: string; strokeWidth?: number;
}) {
  const p = { stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'car' && (<>
        <Path {...p} d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <Circle {...p} cx="7" cy="17" r="2" /><Path {...p} d="M9 17h6" /><Circle {...p} cx="17" cy="17" r="2" />
      </>)}
      {name === 'plane' && (
        <Path {...p} d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
      )}
      {name === 'train' && (<>
        <Path {...p} d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />
        <Path {...p} d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />
        <Path {...p} d="m8 19-2 3" /><Path {...p} d="m16 19 2 3" />
      </>)}
      {name === 'bus' && (<>
        <Rect {...p} x="4" y="3" width="16" height="15" rx="2" /><Path {...p} d="M4 11h16" /><Path {...p} d="M7 21v-3M17 21v-3" />
      </>)}
      {name === 'clock' && (<><Circle {...p} cx="12" cy="12" r="9" /><Path {...p} d="M12 7v5l3 2" /></>)}
      {name === 'pin' && (<>
        <Path {...p} d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><Circle {...p} cx="12" cy="10" r="2.5" />
      </>)}
      {name === 'walk' && (<>
        <Circle {...p} cx="13" cy="4" r="2" /><Path {...p} d="M10 21l2-6 3 3v3M8 12l3-4 4 3 3 1M12 15l-1-4" />
      </>)}
      {name === 'back' && <Path {...p} d="M15 18l-6-6 6-6" />}
      {name === 'chevronDown' && <Path {...p} d="M6 9l6 6 6-6" />}
      {name === 'chevronRight' && <Path {...p} d="M9 6l6 6-6 6" />}
      {name === 'arrowRight' && <Path {...p} d="M5 12h14M13 6l6 6-6 6" />}
      {name === 'external' && <Path {...p} d="M7 17L17 7M8 7h9v9" />}
      {name === 'swap' && <Path {...p} d="M7 4v16M7 4L3 8M7 4l4 4M17 20V4M17 20l-4-4M17 20l4-4" />}
      {name === 'calendar' && (<>
        <Rect {...p} x="3" y="5" width="18" height="16" rx="2" /><Path {...p} d="M3 10h18M8 3v4M16 3v4" />
      </>)}
    </Svg>
  );
}
