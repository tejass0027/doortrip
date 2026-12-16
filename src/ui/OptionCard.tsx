import { Fragment } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { BookLink, Leg, Pick } from '@/engine/types';
import { Icon, iconForLeg } from './Icon';
import { SegmentBar } from './SegmentBar';
import { clock, duration, inr } from './format';
import { PROFILE_STYLE, colors, fonts } from './theme';

function openBooking(url: string) {
  if (Platform.OS === 'web') window.open(url, '_blank', 'noopener');
  else Linking.openURL(url);
}

export function OptionCard({ pick, open, onToggle, destName }: {
  pick: Pick;
  open: boolean;
  onToggle: () => void;
  destName: string;
}) {
  const { journey: j } = pick;
  const style = PROFILE_STYLE[pick.profile];
  // Mode icons for the summary row: vehicles only (no waits or short walks), repeats merged.
  const modes = j.legs
    .filter((l) => l.kind !== 'buffer' && l.kind !== 'walk')
    .map((l) => iconForLeg(l.kind))
    .filter((icon, i, a) => i === 0 || a[i - 1] !== icon);
  const bufferH = Math.floor(j.bufferMin / 60);
  const bufferM = j.bufferMin % 60;
  const bufferText = bufferH ? `${bufferH}h${bufferM ? ` ${bufferM}m` : ''}` : `${bufferM} min`;

  return (
    <View style={s.card}>
      <Pressable
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${style.tag}, ${style.badge}. ${duration(j.totalMin)}, ${inr(j.totalCost)}. Leave ${clock(j.leaveMin)}, arrive ${clock(j.arriveMin)}.`}
        style={s.summary}
      >
        <View style={s.rowBetween}>
          <View style={[s.tag, { backgroundColor: style.color }]}><Text style={s.tagText}>{style.tag}</Text></View>
          <Text style={[s.badge, { color: style.color }]}>{style.badge}</Text>
        </View>
        <View style={[s.rowBetween, { alignItems: 'flex-end' }]}>
          <View>
            <Text style={s.big}>{duration(j.totalMin)}</Text>
            <Text style={s.caption}>door to door</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={s.big}>{inr(j.totalCost)}</Text>
            <Text style={s.caption}>total, all legs</Text>
          </View>
        </View>
        <SegmentBar legs={j.legs} />
        <View style={[s.rowBetween, { flexWrap: 'wrap', rowGap: 6 }]}>
          <Text style={s.times}>
            <Text style={s.mutedText}>Leave </Text><Text style={s.strong}>{clock(j.leaveMin)}</Text>
            <Text style={s.mutedText}> · Arrive </Text><Text style={s.strong}>{clock(j.arriveMin)}</Text>
          </Text>
          <View style={s.modes}>
            {modes.map((m, i) => (
              <Fragment key={i}>
                {i > 0 && <Icon name="chevronRight" size={10} color="#A3A7B0" strokeWidth={2.5} />}
                <Icon name={m} size={18} color={colors.inkSoft} strokeWidth={1.8} />
              </Fragment>
            ))}
            <View style={{ marginLeft: 6, transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
              <Icon name="chevronDown" size={16} color={colors.muted} strokeWidth={2} />
            </View>
          </View>
        </View>
      </Pressable>

      {open && (
        <View style={s.timeline}>
          {j.legs.map((l, i) => <LegRow key={i} leg={l} />)}
          <ArriveRow time={clock(j.arriveMin)} destName={destName} />
          <View style={s.totalBox}>
            <Text style={s.totalNote}>Includes {bufferText} of {j.mode === 'flight' ? 'airport' : 'station'} waiting time</Text>
            <Text style={s.totalCost}>{inr(j.totalCost)}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

function LegRow({ leg }: { leg: Leg }) {
  const wait = leg.kind === 'buffer';
  const iconBg = wait ? colors.waitSoft : leg.isMain ? colors.ink : colors.localSoft;
  const iconFg = wait ? colors.muted : leg.isMain ? '#FFFFFF' : colors.blue;
  return (
    <View style={s.legRow}>
      <Text style={[s.legTime, wait && { color: colors.muted }]}>{clock(leg.startMin)}</Text>
      <View style={s.rail}>
        <View style={[s.dot, { backgroundColor: iconBg }]}>
          <Icon name={iconForLeg(leg.kind)} size={16} color={iconFg} />
        </View>
        <View style={s.railLine} />
      </View>
      <View style={s.legBody}>
        <Text style={[s.legTitle, wait && { color: colors.inkSoft }]}>{leg.title}</Text>
        <Text style={s.legDetail}>{leg.detail}</Text>
        {!wait && (leg.cost > 0 || leg.book || leg.payNote) && (
          <View style={s.costRow}>
            <Text style={s.legCost}>
              {leg.cost ? inr(leg.cost) : 'Free'}
              {leg.costNote ? <Text style={s.costNote}> {leg.costNote}</Text> : null}
            </Text>
            {leg.book ? (
              <View style={s.bookRow}>
                <BookButton link={leg.book} />
                {leg.altBook ? <BookButton link={leg.altBook} /> : null}
              </View>
            ) : leg.payNote ? (
              <Text style={s.payNote}>{leg.payNote}</Text>
            ) : null}
          </View>
        )}
      </View>
    </View>
  );
}

function BookButton({ link }: { link: BookLink }) {
  return (
    <Pressable
      onPress={() => openBooking(link.url)}
      accessibilityRole="link"
      accessibilityLabel={`Book on ${link.provider}, opens ${link.provider}`}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [s.book, (pressed || hovered) && s.bookActive]}
    >
      {({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => (
        <>
          <Text style={[s.bookText, (pressed || hovered) && { color: '#FFFFFF' }]}>Book on {link.provider}</Text>
          <Icon name="external" size={13} color={pressed || hovered ? '#FFFFFF' : colors.ink} strokeWidth={2.2} />
        </>
      )}
    </Pressable>
  );
}

function ArriveRow({ time, destName }: { time: string; destName: string }) {
  return (
    <View style={s.legRow}>
      <Text style={s.legTime}>{time}</Text>
      <View style={s.rail}>
        <View style={[s.dot, { backgroundColor: colors.ink }]}><Icon name="pin" size={16} color="#FFFFFF" /></View>
      </View>
      <View style={s.legBody}>
        <Text style={s.legTitle}>Arrive {destName}</Text>
        <Text style={s.legDetail}>Your destination</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 18, borderWidth: 1, borderColor: colors.line, overflow: 'hidden' },
  summary: { padding: 16, gap: 12 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  tag: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: 6 },
  tagText: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 0.8, color: '#FFFFFF' },
  badge: { fontFamily: fonts.semibold, fontSize: 12.5 },
  big: { fontFamily: fonts.display, fontSize: 30, lineHeight: 32, color: colors.ink },
  caption: { fontFamily: fonts.regular, fontSize: 12.5, color: colors.muted, marginTop: 2 },
  times: { fontFamily: fonts.regular, fontSize: 13, color: colors.ink },
  mutedText: { color: colors.muted },
  strong: { fontFamily: fonts.bold },
  modes: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  timeline: { borderTopWidth: 1, borderTopColor: colors.line, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 18 },
  legRow: { flexDirection: 'row', gap: 10 },
  legTime: { width: 54, fontFamily: fonts.semibold, fontSize: 13, color: colors.ink, paddingTop: 7, fontVariant: ['tabular-nums'] },
  rail: { width: 32, alignItems: 'center' },
  dot: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  railLine: { flex: 1, width: 2, minHeight: 12, backgroundColor: colors.line },
  legBody: { flex: 1, minWidth: 0, paddingTop: 6, paddingBottom: 18, gap: 3 },
  legTitle: { fontFamily: fonts.semibold, fontSize: 14, lineHeight: 19, color: colors.ink },
  legDetail: { fontFamily: fonts.regular, fontSize: 12.5, lineHeight: 17, color: colors.muted },
  costRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  legCost: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
  costNote: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted },
  bookRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  book: { height: 40, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1.5, borderColor: colors.ink, flexDirection: 'row', alignItems: 'center', gap: 6 },
  bookActive: { backgroundColor: colors.ink },
  bookText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.ink },
  payNote: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  totalBox: { marginTop: 2, backgroundColor: colors.ground, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14, flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  totalNote: { flex: 1, fontFamily: fonts.regular, fontSize: 13, color: colors.inkSoft },
  totalCost: { fontFamily: fonts.bold, fontSize: 13, color: colors.ink },
});
