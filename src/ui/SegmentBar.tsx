import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { Leg } from '@/engine/types';
import { useThemed, type Colors } from './theme';

// Diagonal stripes drawn wide and clipped by the segment, so waiting time reads as "not moving".
const STRIPES = Array.from({ length: 140 }, (_, i) => `M${i * 6 - 8} 8 L${i * 6} 0`).join(' ');

export function SegmentBar({ legs }: { legs: Leg[] }) {
  const { colors, s } = useThemed(makeStyles);
  return (
    <View style={s.bar} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {legs.map((l, i) => (
        <View
          key={i}
          style={[s.seg, { flexGrow: l.durationMin, backgroundColor: l.kind === 'buffer' ? colors.waitSoft : l.isMain ? colors.ink : colors.local }]}
        >
          {l.kind === 'buffer' && (
            <Svg width={840} height={8} style={StyleSheet.absoluteFill}>
              <Path d={STRIPES} stroke={colors.waitStripe} strokeWidth={2.2} />
            </Svg>
          )}
        </View>
      ))}
    </View>
  );
}

export function LegendSwatch({ kind }: { kind: 'local' | 'main' | 'wait' }) {
  const { colors, s } = useThemed(makeStyles);
  return (
    <View style={[s.swatch, { backgroundColor: kind === 'wait' ? colors.waitSoft : kind === 'main' ? colors.ink : colors.local }]}>
      {kind === 'wait' && (
        <Svg width={840} height={8} style={StyleSheet.absoluteFill}>
          <Path d={STRIPES} stroke={colors.waitStripe} strokeWidth={2.2} />
        </Svg>
      )}
    </View>
  );
}

const makeStyles = (c: Colors) => StyleSheet.create({
  bar: { flexDirection: 'row', height: 8, gap: 2, borderRadius: 4, overflow: 'hidden' },
  seg: { flexBasis: 0, minWidth: 4, overflow: 'hidden' },
  swatch: { width: 14, height: 8, borderRadius: 2, overflow: 'hidden' },
});
