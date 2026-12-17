import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CITIES } from '@/engine/data';
import { placeById } from '@/engine/pins';
import { plan, toMin } from '@/engine/plan';
import type { Profile } from '@/engine/types';
import { Icon } from '@/ui/Icon';
import { OptionCard } from '@/ui/OptionCard';
import { LegendSwatch } from '@/ui/SegmentBar';
import { ampm, isoDate, parseIso, prettyDate } from '@/ui/format';
import { fonts, useThemed, type Colors } from '@/ui/theme';

export default function ResultsScreen() {
  const { colors, s } = useThemed(makeStyles);
  const insets = useSafeAreaInsets();
  const p = useLocalSearchParams<{ from: string; to: string; date: string; after: string }>();
  const after = /^\d{2}:\d{2}$/.test(p.after ?? '') ? p.after : '06:00';
  // Reject dates that roll over (31 Feb) or have already passed, e.g. from an old link.
  const date =
    /^\d{4}-\d{2}-\d{2}$/.test(p.date ?? '') && isoDate(parseIso(p.date)) === p.date && p.date >= isoDate(new Date())
      ? p.date
      : null;
  const from = placeById(p.from ?? '');
  const to = placeById(p.to ?? '');

  const picks = useMemo(
    () => (from && to && date ? plan({ fromId: from.id, toId: to.id, date, leaveAfterMin: toMin(after) }) : []),
    [from, to, date, after],
  );
  const [open, setOpen] = useState<Profile | null>(null);

  const problem =
    !from || !to || !date
      ? 'This search link is incomplete or out of date. Please search again.'
      : from.city === to.city
        ? 'Pick a start and destination in different cities.'
        : 'Nothing leaves late enough for this search. Try an earlier "leave after" time or another date.';

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <View style={{ flex: 1, backgroundColor: colors.ground }}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
        <View style={[s.header, { paddingTop: insets.top + 16 }]}>
          <View style={[s.wrap, { gap: 14 }]}>
            <View style={s.headRow}>
              <Pressable onPress={goBack} style={s.iconBtn} accessibilityRole="button" accessibilityLabel="Back to search">
                <Icon name="back" size={20} color="#FFFFFF" strokeWidth={2} />
              </Pressable>
              <Text style={s.brand}>DoorTrip</Text>
              <Pressable onPress={goBack} style={s.editBtn} accessibilityRole="button" accessibilityLabel="Edit search">
                <Text style={s.editText}>Edit</Text>
              </Pressable>
            </View>
            {from && to ? (
              <View style={{ gap: 6 }}>
                <View style={s.route}>
                  <Text style={s.routeText}>{from.name}</Text>
                  <Icon name="arrowRight" size={18} color="#9CA3AF" strokeWidth={2} />
                  <Text style={s.routeText}>{to.name}</Text>
                </View>
                <Text style={s.headSub}>
                  {CITIES[from.city].name} to {CITIES[to.city].name}
                  {date ? ` · ${prettyDate(date)}` : ''} · 1 adult · Leave after {ampm(after)}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View style={s.wrap}>
          {picks.length ? (
            <>
              <View style={s.intro}>
                <Text style={s.h1} accessibilityRole="header">
                  {picks.length} door-to-door option{picks.length > 1 ? 's' : ''}
                </Text>
                <Text style={s.introText}>
                  Times and prices cover your whole trip: rides to and from the airport or station, the ticket, and waiting time for check-in and baggage.
                </Text>
                <View style={s.legend}>
                  <Legend kind="local" label="Local travel" />
                  <Legend kind="main" label="Main journey" />
                  <Legend kind="wait" label="Waiting time" />
                </View>
              </View>
              <View style={s.cards}>
                {picks.map((pk) => (
                  <OptionCard
                    key={pk.profile}
                    pick={pk}
                    open={open === pk.profile}
                    onToggle={() => setOpen(open === pk.profile ? null : pk.profile)}
                    destName={to!.name}
                  />
                ))}
              </View>
            </>
          ) : (
            <View style={s.empty}>
              <Text style={s.h1}>No options found</Text>
              <Text style={s.introText}>{problem}</Text>
              <Pressable onPress={goBack} style={s.emptyBtn} accessibilityRole="button">
                <Text style={s.emptyBtnText}>Change search</Text>
              </Pressable>
            </View>
          )}
          <Text style={s.foot}>
            Prices and timings are estimates from sample data. You book each leg on the provider&apos;s own site or app; DoorTrip doesn&apos;t take payments.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function Legend({ kind, label }: { kind: 'local' | 'main' | 'wait'; label: string }) {
  const { s } = useThemed(makeStyles);
  return (
    <View style={s.legendItem}>
      <LegendSwatch kind={kind} />
      <Text style={s.legendText}>{label}</Text>
    </View>
  );
}

const makeStyles = (c: Colors) => StyleSheet.create({
  wrap: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  header: { backgroundColor: c.header, paddingHorizontal: 16, paddingBottom: 22 },
  headRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.headerBtn, alignItems: 'center', justifyContent: 'center' },
  brand: { fontFamily: fonts.display, fontSize: 17, color: '#FFFFFF' },
  editBtn: { height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: c.headerLine, justifyContent: 'center' },
  editText: { fontFamily: fonts.semibold, fontSize: 14, color: '#FFFFFF' },
  route: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  routeText: { fontFamily: fonts.displaySemi, fontSize: 22, lineHeight: 27, color: '#FFFFFF' },
  headSub: { fontFamily: fonts.regular, fontSize: 13.5, lineHeight: 19, color: c.headerSub },
  intro: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 6, gap: 10 },
  h1: { fontFamily: fonts.display, fontSize: 19, color: c.ink },
  introText: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 19, color: c.muted },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendText: { fontFamily: fonts.regular, fontSize: 12, color: c.inkSoft },
  cards: { paddingHorizontal: 12, paddingTop: 10, gap: 12 },
  empty: { padding: 20, gap: 10 },
  emptyBtn: { alignSelf: 'flex-start', height: 44, paddingHorizontal: 18, borderRadius: 22, backgroundColor: c.solid, justifyContent: 'center', marginTop: 6 },
  emptyBtnText: { fontFamily: fonts.semibold, fontSize: 14, color: c.onSolid },
  foot: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: c.muted, paddingHorizontal: 20, marginTop: 18 },
});
