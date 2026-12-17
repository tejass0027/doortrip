import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CITIES, PLACES } from '@/engine/data';
import type { CityId } from '@/engine/types';
import { Icon } from './Icon';
import { fonts, useThemed, type Colors } from './theme';

export function PlacePicker({ visible, title, selectedId, onPick, onClose }: {
  visible: boolean;
  title: string;
  selectedId: string;
  onPick: (id: string) => void;
  onClose: () => void;
}) {
  const { colors, s } = useThemed(makeStyles);
  const insets = useSafeAreaInsets();
  const cities = Object.keys(CITIES) as CityId[];
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose} transparent>
      <View style={s.scrim}>
        <View style={[s.sheet, { paddingBottom: insets.bottom + 12 }]}>
          <View style={s.head}>
            <Text style={s.title} accessibilityRole="header">{title}</Text>
            <Pressable onPress={onClose} style={s.close} accessibilityRole="button">
              <Text style={s.closeText}>Close</Text>
            </Pressable>
          </View>
          <ScrollView>
            {cities.map((c) => (
              <View key={c}>
                <Text style={s.city}>{CITIES[c].name}</Text>
                {PLACES.filter((p) => p.city === c).map((p) => {
                  const on = p.id === selectedId;
                  return (
                    <Pressable
                      key={p.id}
                      onPress={() => onPick(p.id)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: on }}
                      style={({ pressed }) => [s.row, pressed && { backgroundColor: colors.ground }]}
                    >
                      <Icon name="pin" size={18} color={on ? colors.blue : colors.muted} />
                      <Text style={[s.rowText, on && { color: colors.blue, fontFamily: fonts.semibold }]}>{p.name}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const makeStyles = (c: Colors) => StyleSheet.create({
  scrim: { flex: 1, backgroundColor: 'rgba(21,23,28,0.45)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: c.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '80%', width: '100%', maxWidth: 560, alignSelf: 'center' },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  title: { fontFamily: fonts.display, fontSize: 19, color: c.ink },
  close: { height: 44, paddingHorizontal: 12, justifyContent: 'center' },
  closeText: { fontFamily: fonts.semibold, fontSize: 15, color: c.blue },
  city: { fontFamily: fonts.semibold, fontSize: 12, letterSpacing: 0.8, color: c.muted, textTransform: 'uppercase', paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, paddingHorizontal: 20 },
  rowText: { fontFamily: fonts.medium, fontSize: 16, color: c.ink },
});
