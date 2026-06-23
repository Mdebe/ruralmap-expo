import { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, Circle, Defs, Pattern, Path } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { Home, Plus, Minus, LocateFixed } from 'lucide-react-native';
import { Household } from '@/lib/mockData';
import { colors, radius, shadow } from '@/lib/theme';

function project(households: Household[]) {
  const lats = households.map((h) => h.lat);
  const lngs = households.map((h) => h.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  return households.map((h) => ({
    ...h,
    xPct: ((h.lng - minLng) / (maxLng - minLng || 1)) * 0.82 + 0.09,
    yPct: 1 - (((h.lat - minLat) / (maxLat - minLat || 1)) * 0.82 + 0.09),
  }));
}

export default function MapView({
  households,
  height = 480,
}: {
  households: Household[];
  height?: number;
}) {
  const router = useRouter();
  const width = Dimensions.get('window').width;
  const pins = useMemo(() => project(households), [households]);
  const [activeId, setActiveId] = useState<string | undefined>(pins[0]?.id);
  const active = pins.find((p) => p.id === activeId);

  return (
    <View style={[styles.wrap, { height }]}>
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
        <Defs>
          <Pattern id="terrain" width="28" height="28" patternUnits="userSpaceOnUse">
            <Rect width="28" height="28" fill="#3c4a3a" />
            <Path d="M0 28 L28 0" stroke="#46583f" strokeWidth="14" />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#terrain)" />
      </Svg>

      {pins.map((p) => {
        const isActive = p.id === activeId;
        return (
          <TouchableOpacity
            key={p.id}
            onPress={() => setActiveId(p.id)}
            style={[
              styles.pinWrap,
              { left: p.xPct * width - 14, top: p.yPct * height - 28 },
            ]}
          >
            <View style={[styles.pin, { backgroundColor: isActive ? colors.clay : colors.forest }]}>
              <Home color={colors.white} size={13} />
            </View>
            <View style={styles.pinStem} />
          </TouchableOpacity>
        );
      })}

      <View style={[styles.meDot, { left: width * 0.46 - 8, top: height * 0.52 - 8 }]}>
        <View style={styles.meDotInner} />
      </View>

      <View style={styles.zoomCtl}>
        <TouchableOpacity style={styles.zoomBtn}>
          <Plus color={colors.ink} size={16} />
        </TouchableOpacity>
        <View style={styles.zoomDivider} />
        <TouchableOpacity style={styles.zoomBtn}>
          <Minus color={colors.ink} size={16} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.locateBtn}>
        <LocateFixed color={colors.forest} size={16} />
      </TouchableOpacity>

      <Text style={styles.googleLabel}>Google</Text>

      {active && (
        <View style={[styles.infoCard, shadow.card]}>
          <Text style={styles.infoTitle}>
            House {active.houseNumber} &ndash; {active.surname} Family
          </Text>
          <Text style={styles.infoAddress}>{active.digitalAddress}</Text>
          <Text style={styles.infoMeta}>
            {active.village} &middot; {active.occupants} Occupants &middot; {active.phone}
          </Text>
          <TouchableOpacity
            style={styles.directionsBtn}
            onPress={() => router.push(`/household/${active.id}` as any)}
          >
            <Text style={styles.directionsText}>Directions</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%', overflow: 'hidden', backgroundColor: '#3c4a3a', position: 'relative' },
  pinWrap: { position: 'absolute', alignItems: 'center' },
  pin: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinStem: { width: 2, height: 8, backgroundColor: 'rgba(255,255,255,0.7)' },
  meDot: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meDotInner: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#3B82F6' },
  zoomCtl: {
    position: 'absolute',
    right: 12,
    top: '45%',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  zoomBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  zoomDivider: { height: 1, backgroundColor: colors.line },
  locateBtn: {
    position: 'absolute',
    right: 12,
    bottom: 90,
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleLabel: { position: 'absolute', left: 12, bottom: 8, color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '700' },
  infoCard: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 12,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    padding: 12,
  },
  infoTitle: { fontSize: 13, fontWeight: '800', color: colors.ink },
  infoAddress: { fontFamily: 'Courier', fontSize: 11, color: colors.forest, marginTop: 2 },
  infoMeta: { fontSize: 11, color: colors.muted, marginTop: 4 },
  directionsBtn: {
    marginTop: 8,
    backgroundColor: colors.forest,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 7,
    alignSelf: 'flex-start',
  },
  directionsText: { color: colors.white, fontSize: 12, fontWeight: '700' },
});
