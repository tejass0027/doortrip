import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CITIES } from '@/engine/data';
import { placeById } from '@/engine/pins';
import { Icon } from '@/ui/Icon';
import { MapPicker } from '@/ui/MapPicker';
import { ampm, isoDate, shortDay, shortMonth } from '@/ui/format';
import { fonts, useThemed, type Colors } from '@/ui/theme';

const TIMES = ['05:00', '06:00', '09:00', '12:00', '15:00', '18:00'];

export default function SearchScreen() {
  const { colors, s, dark, toggle } = useThemed(makeStyles);
  const insets = useSafeAreaInsets();
  const [fromId, setFromId] = useState('koramangala');
  const [toId, setToId] = useState('andheri_w');
  const days = useMemo(() => Array.from({ length: 10 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  }), []);
  const [date, setDate] = useState(isoDate(days[0]));
  const [after, setAfter] = useState('06:00');
  const [picking, setPicking] = useState<'from' | 'to' | null>(null);

  const from = placeById(fromId)!;
  const to = placeById(toId)!;
  const sameCity = from.city === to.city;

  const search = () => router.push({ pathname: '/results', params: { from: fromId, to: toId, date, after } });

  return (
    <View style={{ flex: 1, backgroundColor: colors.ground }}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        <View style={[s.header, { paddingTop: insets.top + 20 }]}>
          <View style={s.wrap}>
            <View style={s.topRow}>
              <Text style={s.brand}>DoorTrip</Text>
              <Pressable onPress={toggle} style={s.themeBtn} accessibilityRole="button"
                accessibilityLabel={`Switch to ${dark ? 'light' : 'dark'} mode`}>
                <Text style={s.themeText}>{dark ? 'Light mode' : 'Dark mode'}</Text>
              </Pressable>
            </View>
            <Text style={s.h1} accessibilityRole="header">Plan the whole trip, door to door.</Text>
            <Text style={s.sub}>The ride to the airport, station or bus stop, the flight, train or bus, and the ride at the other end, with the real total time and cost.</Text>
          </View>
        </View>

        <View style={[s.wrap, s.cardWrap]}>
        <View style={s.card}>
          <View>
            <Field label="From" value={from.name} city={CITIES[from.city].name} onPress={() => setPicking('from')} />
            <View style={s.divider} />
            <Field label="To" value={to.name} city={CITIES[to.city].name} onPress={() => setPicking('to')} />
            <Pressable
              onPress={() => { setFromId(toId); setToId(fromId); }}
              style={s.swap}
              accessibilityRole="button"
              accessibilityLabel="Swap from and to"
            >
              <Icon name="swap" size={18} color={colors.ink} />
            </Pressable>
          </View>

          <Text style={s.label}>Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
            {days.map((d) => {
              const iso = isoDate(d);
              const on = iso === date;
              return (
                <Pressable key={iso} onPress={() => setDate(iso)} accessibilityRole="button" accessibilityState={{ selected: on }}
                  accessibilityLabel={`${shortDay(d)} ${d.getDate()} ${shortMonth(d)}`}
                  style={[s.dayChip, on && s.chipOn]}>
                  <Text style={[s.dayTop, on && s.chipOnText]}>{shortDay(d)}</Text>
                  <Text style={[s.dayNum, on && s.chipOnText]}>{d.getDate()}</Text>
                  <Text style={[s.dayTop, on && s.chipOnText]}>{shortMonth(d)}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Text style={s.label}>Leave home after</Text>
          <View style={[s.chips, { flexWrap: 'wrap' }]}>
            {TIMES.map((t) => {
              const on = t === after;
              return (
                <Pressable key={t} onPress={() => setAfter(t)} accessibilityRole="button" accessibilityState={{ selected: on }}
                  accessibilityLabel={`Leave after ${ampm(t)}`}
                  style={[s.timeChip, on && s.chipOn]}>
                  <Text style={[s.timeText, on && s.chipOnText]}>{ampm(t)}</Text>
                </Pressable>
              );
            })}
          </View>

          {sameCity && <Text style={s.warn}>Pick places in two different cities. DoorTrip plans long-distance trips.</Text>}

          <Pressable onPress={search} disabled={sameCity} accessibilityRole="button"
            style={({ pressed }) => [s.cta, sameCity && { opacity: 0.4 }, pressed && { opacity: 0.85 }]}>
            <Text style={s.ctaText}>Find door-to-door options</Text>
            <Icon name="arrowRight" size={18} color={colors.onSolid} strokeWidth={2.2} />
          </Pressable>
        </View>
        </View>

        <Text style={[s.wrap, s.foot]}>
          Sample data for Bengaluru and Mumbai. You book each leg on the provider&apos;s own site or app; DoorTrip doesn&apos;t take payments.
        </Text>
      </ScrollView>

      <MapPicker
        visible={picking !== null}
        title={picking === 'from' ? 'Where are you starting?' : 'Where are you going?'}
        selectedId={picking === 'from' ? fromId : toId}
        onPick={(id) => { if (picking === 'from') setFromId(id); else setToId(id); setPicking(null); }}
        onClose={() => setPicking(null)}
      />
    </View>
  );
}

function Field({ label, value, city, onPress }: { label: string; value: string; city: string; onPress: () => void }) {
  const { s } = useThemed(makeStyles);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${label}: ${value}, ${city}`} style={s.field}>
      <Text style={s.fieldLabel}>{label}</Text>
      <Text style={s.fieldValue}>{value}</Text>
      <Text style={s.fieldCity}>{city}</Text>
    </Pressable>
  );
}

const makeStyles = (c: Colors) => StyleSheet.create({
  wrap: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  header: { backgroundColor: c.header, paddingHorizontal: 20, paddingBottom: 56 },
  brand: { fontFamily: fonts.display, fontSize: 17, color: '#FFFFFF' },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  themeBtn: { height: 40, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: c.headerLine, justifyContent: 'center' },
  themeText: { fontFamily: fonts.semibold, fontSize: 14, color: '#FFFFFF' },
  h1: { fontFamily: fonts.display, fontSize: 30, lineHeight: 36, color: '#FFFFFF' },
  sub: { fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 21, color: c.headerSub, marginTop: 10 },
  cardWrap: { paddingHorizontal: 12, marginTop: -36 },
  card: { backgroundColor: c.card, borderRadius: 20, borderWidth: 1, borderColor: c.line, padding: 16 },
  field: { paddingVertical: 10, paddingRight: 56, minHeight: 64 },
  fieldLabel: { fontFamily: fonts.semibold, fontSize: 12, color: c.muted, letterSpacing: 0.4 },
  fieldValue: { fontFamily: fonts.displaySemi, fontSize: 20, color: c.ink, marginTop: 2 },
  fieldCity: { fontFamily: fonts.regular, fontSize: 13, color: c.muted },
  divider: { height: 1, backgroundColor: c.line },
  swap: { position: 'absolute', right: 4, top: '50%', marginTop: -22, width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: c.line, backgroundColor: c.card, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: c.inkSoft, marginTop: 18, marginBottom: 8 },
  chips: { flexDirection: 'row', gap: 8 },
  dayChip: { width: 56, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: c.line, alignItems: 'center' },
  dayTop: { fontFamily: fonts.medium, fontSize: 11.5, color: c.muted },
  dayNum: { fontFamily: fonts.displaySemi, fontSize: 18, color: c.ink },
  timeChip: { height: 44, paddingHorizontal: 14, borderRadius: 22, borderWidth: 1, borderColor: c.line, justifyContent: 'center' },
  timeText: { fontFamily: fonts.medium, fontSize: 14, color: c.ink },
  chipOn: { backgroundColor: c.solid, borderColor: c.solid },
  chipOnText: { color: c.onSolid },
  warn: { fontFamily: fonts.medium, fontSize: 13, color: c.orange, marginTop: 16 },
  cta: { marginTop: 22, height: 54, borderRadius: 27, backgroundColor: c.solid, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  ctaText: { fontFamily: fonts.semibold, fontSize: 16, color: c.onSolid },
  foot: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: c.muted, paddingHorizontal: 20, marginTop: 18 },
});
