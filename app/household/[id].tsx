import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  User,
  Phone,
  MapPinned,
  Hash,
  Users2,
  Compass,
  Navigation,
  Share2,
  LucideIcon,
} from 'lucide-react-native';
import { findHousehold } from '@/lib/mockData';
import { colors, radius, shadow } from '@/lib/theme';
import ScreenHeader from '@/components/ScreenHeader';
import StatusBadge from '@/components/StatusBadge';
import DigitalAddressStamp from '@/components/DigitalAddressStamp';

function InfoRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Icon color={colors.forest} size={16} />
      </View>
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function HouseholdDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const household = findHousehold(id);

  if (!household) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader title="Household Details" />
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Household not found</Text>
          <Text style={styles.notFoundBody}>
            We couldn&rsquo;t find a record at that address. Try searching by surname or house
            number.
          </Text>
          <TouchableOpacity style={styles.notFoundBtn} onPress={() => router.push('/search')}>
            <Text style={styles.notFoundBtnText}>Go to Search</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Household Details" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero} />

        <View style={styles.body}>
          <View style={[styles.summaryCard, shadow.card]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.summaryTitle}>
                House {household.houseNumber} &ndash; {household.surname} Family
              </Text>
              <Text style={styles.summaryAddress}>{household.digitalAddress}</Text>
            </View>
            <StatusBadge status={household.status} />
          </View>

          <View style={styles.infoCard}>
            <InfoRow icon={User} label="Head of Household" value={household.headOfHousehold} />
            <InfoRow icon={Phone} label="Phone Number" value={household.phone} />
            <InfoRow icon={MapPinned} label="Village" value={household.village} />
            <InfoRow icon={Hash} label="Ward" value={household.ward} />
            <InfoRow icon={Users2} label="Number of Occupants" value={String(household.occupants)} />
            <InfoRow
              icon={Compass}
              label="GPS Location"
              value={`${household.lat.toFixed(4)}, ${household.lng.toFixed(4)}`}
            />
          </View>

          <View style={{ marginTop: 16 }}>
            <DigitalAddressStamp
              address={household.digitalAddress}
              municipality="KMS"
              area={household.village.slice(0, 4).toUpperCase()}
              houseNumber={household.houseNumber}
              compact
            />
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.directionsBtn}>
              <Navigation color={colors.white} size={16} />
              <Text style={styles.directionsText}>Directions</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareBtn}>
              <Share2 color={colors.ink} size={16} />
              <Text style={styles.shareText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand },
  hero: { height: 160, backgroundColor: '#9fae8a' },
  body: { paddingHorizontal: 20, paddingBottom: 24 },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.paper,
    borderRadius: radius.xl,
    padding: 16,
    marginTop: -24,
  },
  summaryTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },
  summaryAddress: { fontFamily: 'Courier', fontSize: 12, color: colors.forest, marginTop: 2 },
  infoCard: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    borderRadius: radius.xl,
    paddingHorizontal: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.forestLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: { fontSize: 11, color: colors.muted },
  infoValue: { fontSize: 14, fontWeight: '700', color: colors.ink, marginTop: 1 },
  actionsRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  directionsBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.forest,
    borderRadius: radius.md,
    paddingVertical: 14,
  },
  directionsText: { color: colors.white, fontSize: 14, fontWeight: '800' },
  shareBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    paddingVertical: 14,
  },
  shareText: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 10 },
  notFoundTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },
  notFoundBody: { fontSize: 13, color: colors.muted, textAlign: 'center' },
  notFoundBtn: { backgroundColor: colors.forest, borderRadius: radius.md, paddingHorizontal: 20, paddingVertical: 12, marginTop: 8 },
  notFoundBtnText: { color: colors.white, fontWeight: '800', fontSize: 14 },
});
