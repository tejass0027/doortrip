import { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CITIES, PLACES } from '@/engine/data';
import { CITY_CENTERS, cityAt, pinId, placeById } from '@/engine/pins';
import type { CityId, LatLng } from '@/engine/types';
import { Icon } from './Icon';
import { fonts, useThemed, type Colors } from './theme';

interface Props {
  visible: boolean;
  title: string;
  selectedId: string;
  onPick: (id: string) => void;
  onClose: () => void;
}

// OpenStreetMap's free search. Fine for a demo; it needs a paid provider before launch.
const GEO = 'https://nominatim.openstreetmap.org';

interface GeoResult { lat: string; lon: string; display_name: string; name?: string }

const shortName = (r: GeoResult) => r.name || r.display_name.split(',').slice(0, 2).join(',');

export function MapPicker(props: Props) {
  if (!props.visible) return null;
  return (
    <Modal visible animationType="fade" onRequestClose={props.onClose}>
      <PickerBody {...props} />
    </Modal>
  );
}

function PickerBody({ title, selectedId, onPick, onClose }: Props) {
  const { colors, s, dark } = useThemed(makeStyles);
  const start = placeById(selectedId);
  const startPoint = start ?? CITY_CENTERS.BLR;
  // Where the map opens; kept so the map is only built once.
  const [origin] = useState(startPoint);
  const [point, setPoint] = useState<LatLng>({ lat: startPoint.lat, lng: startPoint.lng });
  const [name, setName] = useState(start?.name ?? '');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [note, setNote] = useState('');
  const holder = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  // A name we already know for the next map stop, so we don't look it up.
  const known = useRef<string | null>(start?.name ?? null);

  useEffect(() => {
    const m = L.map(holder.current!, { zoomControl: false }).setView([origin.lat, origin.lng], 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(m);
    L.control.zoom({ position: 'bottomright' }).addTo(m);
    m.on('click', (e) => m.panTo(e.latlng));
    m.on('movestart', () => setName(''));
    let timer: ReturnType<typeof setTimeout>;
    let request = 0;
    m.on('moveend', () => {
      const c = m.getCenter();
      const here = { lat: c.lat, lng: c.lng };
      setPoint(here);
      clearTimeout(timer);
      const mine = ++request;
      if (known.current) {
        setName(known.current);
        known.current = null;
        return;
      }
      timer = setTimeout(async () => {
        let found = 'Pinned location';
        try {
          const res = await fetch(`${GEO}/reverse?format=jsonv2&zoom=18&lat=${here.lat}&lon=${here.lng}`);
          const data: GeoResult = await res.json();
          if (data.display_name) found = shortName(data);
        } catch {
          // Offline or rate limited: the pin still works without a name.
        }
        if (mine === request) setName(found);
      }, 700);
    });
    map.current = m;
    const resize = setTimeout(() => m.invalidateSize(), 250);
    return () => {
      clearTimeout(timer);
      clearTimeout(resize);
      request++;
      m.remove();
    };
  }, [origin]);

  const goTo = (to: LatLng, label: string | null) => {
    setResults([]);
    setNote('');
    known.current = label;
    map.current?.setView([to.lat, to.lng], 16);
  };

  const search = async () => {
    const text = query.trim();
    if (!text) return;
    setNote('Searching…');
    try {
      const near = cityAt(point) === 'BOM' ? '&viewbox=72.6,19.5,73.3,18.8' : '&viewbox=77.3,13.3,77.9,12.7';
      const res = await fetch(`${GEO}/search?format=jsonv2&countrycodes=in&limit=8${near}&q=${encodeURIComponent(text)}`);
      const data: GeoResult[] = await res.json();
      // Nominatim can return the same address as several map objects; show it once.
      const covered = data.filter(
        (r, i) =>
          cityAt({ lat: Number(r.lat), lng: Number(r.lon) }) &&
          data.findIndex((o) => o.display_name === r.display_name) === i,
      );
      setResults(covered);
      setNote(covered.length ? '' : 'No match in Bengaluru or Mumbai.');
    } catch {
      setNote('Search failed. Check your connection, or drag the map instead.');
    }
  };

  const locate = () => {
    setNote('Finding you…');
    navigator.geolocation.getCurrentPosition(
      (p) => goTo({ lat: p.coords.latitude, lng: p.coords.longitude }, null),
      () => setNote('Could not get your location. Search or drag the map instead.'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  // OpenStreetMap has no dark tiles, so the light ones are inverted.
  useEffect(() => {
    const tiles = map.current?.getPane('tilePane');
    if (tiles) tiles.style.filter = dark ? 'invert(1) hue-rotate(180deg) brightness(0.9)' : '';
  }, [dark]);

  const covered = cityAt(point);

  return (
    <View style={s.screen}>
      <View style={s.panel}>
        <View style={s.head}>
          <Text style={s.title} accessibilityRole="header">{title}</Text>
          <Pressable onPress={onClose} style={s.link} accessibilityRole="button">
            <Text style={s.linkText}>Close</Text>
          </Pressable>
        </View>
        <View style={s.searchRow}>
          <TextInput value={query} onChangeText={setQuery} onSubmitEditing={search} returnKeyType="search"
            placeholder="Search an address or landmark" placeholderTextColor={colors.muted}
            accessibilityLabel="Search an address or landmark" style={s.input} />
          <Pressable onPress={search} style={s.searchBtn} accessibilityRole="button">
            <Text style={s.searchText}>Search</Text>
          </Pressable>
        </View>
        <View style={s.chips}>
          <Pressable onPress={locate} style={s.chip} accessibilityRole="button">
            <Text style={[s.chipText, { color: colors.blue }]}>Use my location</Text>
          </Pressable>
          {(Object.keys(CITY_CENTERS) as CityId[]).map((id) => (
            <Pressable key={id} onPress={() => goTo(PLACES.find((p) => p.city === id)!, null)} style={s.chip} accessibilityRole="button">
              <Text style={s.chipText}>{CITIES[id].name}</Text>
            </Pressable>
          ))}
        </View>
        {note ? <Text style={s.note}>{note}</Text> : null}
        {results.map((r, i) => (
          <Pressable key={i} style={s.result} accessibilityRole="button"
            onPress={() => goTo({ lat: Number(r.lat), lng: Number(r.lon) }, shortName(r))}>
            <Icon name="pin" size={18} color={colors.muted} />
            <Text style={s.resultText} numberOfLines={2}>{r.display_name}</Text>
          </Pressable>
        ))}
      </View>

      <View style={s.mapWrap}>
        <div ref={holder} style={{ position: 'absolute', inset: 0 }} />
        {/* The pin stays in the middle; the map moves under it. */}
        <View style={s.pin} pointerEvents="none">
          <View style={s.pinHead} />
          <View style={s.pinStem} />
        </View>
      </View>

      <View style={s.panel}>
        <Text style={s.picked} numberOfLines={2}>{name || 'Finding this spot…'}</Text>
        <Text style={s.note}>{covered ? CITIES[covered].name : 'Outside Bengaluru and Mumbai'}</Text>
        <Pressable
          disabled={!covered || !name}
          onPress={() => onPick(pinId(point, name)!)}
          accessibilityRole="button"
          style={[s.confirm, (!covered || !name) && { opacity: 0.4 }]}
        >
          <Text style={s.confirmText}>Confirm this spot</Text>
        </Pressable>
      </View>
    </View>
  );
}

const makeStyles = (c: Colors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: c.card },
  panel: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 10 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: fonts.display, fontSize: 19, color: c.ink },
  link: { height: 44, paddingHorizontal: 8, justifyContent: 'center' },
  linkText: { fontFamily: fonts.semibold, fontSize: 15, color: c.blue },
  searchRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  input: { flex: 1, minWidth: 0, height: 46, borderRadius: 12, borderWidth: 1, borderColor: c.line, paddingHorizontal: 14, fontFamily: fonts.regular, fontSize: 15, color: c.ink },
  searchBtn: { height: 46, paddingHorizontal: 16, borderRadius: 12, backgroundColor: c.solid, justifyContent: 'center' },
  searchText: { fontFamily: fonts.semibold, fontSize: 14, color: c.onSolid },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  chip: { height: 36, paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: c.line, justifyContent: 'center' },
  chipText: { fontFamily: fonts.medium, fontSize: 13, color: c.ink },
  note: { fontFamily: fonts.regular, fontSize: 13, color: c.muted, marginTop: 6 },
  result: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, paddingVertical: 4 },
  resultText: { flex: 1, fontFamily: fonts.regular, fontSize: 13.5, color: c.ink },
  // zIndex 0 keeps Leaflet's own layers inside this box.
  mapWrap: { flex: 1, minHeight: 200, zIndex: 0 },
  pin: { position: 'absolute', left: '50%', top: '50%', marginLeft: -12, marginTop: -40, width: 24, height: 40, alignItems: 'center', zIndex: 1000 },
  pinHead: { width: 24, height: 24, borderRadius: 12, backgroundColor: c.ink, borderWidth: 7, borderColor: c.blue },
  pinStem: { width: 3, height: 16, backgroundColor: c.ink },
  picked: { fontFamily: fonts.displaySemi, fontSize: 17, color: c.ink },
  confirm: { marginTop: 10, height: 52, borderRadius: 26, backgroundColor: c.solid, alignItems: 'center', justifyContent: 'center' },
  confirmText: { fontFamily: fonts.semibold, fontSize: 16, color: c.onSolid },
});
