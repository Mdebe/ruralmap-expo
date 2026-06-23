import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Home, MapPin } from 'lucide-react-native';
import { Household } from '@/lib/mockData';
import { colors } from '@/lib/theme';
import StatusBadge from './StatusBadge';

export default function HouseholdListItem({
  household,
  distanceKm,
  showStatus = false,
}: {
  household: Household;
  distanceKm?: number;
  showStatus?: boolean;
}) {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={() => router.push(`/household/${household.id}` as any)}
    >
      <View style={styles.iconWrap}>
        <Home color={colors.forest} size={18} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.name} numberOfLines={1}>
          House {household.houseNumber} &ndash; {household.surname} Family
        </Text>
        <Text style={styles.address}>{household.digitalAddress}</Text>
        <View style={styles.metaRow}>
          <MapPin color={colors.muted} size={11} />
          <Text style={styles.meta}>
            {household.village}
            {distanceKm !== undefined ? ` · ${distanceKm.toFixed(1)} km` : ''}
          </Text>
        </View>
      </View>
      {showStatus && <StatusBadge status={household.status} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.forestLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 14, fontWeight: '700', color: colors.ink },
  address: { fontFamily: 'Courier', fontSize: 11, color: colors.forest },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  meta: { fontSize: 11, color: colors.muted },
});
