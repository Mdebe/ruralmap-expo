import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Home as HomeIcon,
  ShieldCheck,
  Clock,
  Users,
  UserPlus,
  Map as MapIcon,
  Search,
  RefreshCw,
  MapPin,
} from 'lucide-react-native';
import { stats, area, municipality } from '@/lib/mockData';
import StatCard from '@/components/StatCard';
import QuickAction from '@/components/QuickAction';
import { colors, radius, shadow } from '@/lib/theme';

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <View style={styles.dot} />
        </View>
        <Text style={styles.area}>{area}</Text>
        <Text style={styles.municipality}>{municipality}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View style={[styles.locationPill, shadow.card]}>
          <MapPin color={colors.forest} size={15} />
          <Text style={styles.locationText}>Richards Bay &ndash; Mandlazini Area</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard icon={HomeIcon} value={stats.totalHouses.toLocaleString()} label="Total Houses" tone="forest" />
            <StatCard icon={ShieldCheck} value={stats.verifiedHouses.toLocaleString()} label="Verified Houses" tone="forest" />
          </View>
          <View style={styles.statsRow}>
            <StatCard icon={Clock} value={stats.pendingHouses} label="Pending Houses" tone="amber" />
            <StatCard icon={Users} value={stats.totalResidents.toLocaleString()} label="Total Residents" tone="ink" />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={{ gap: 8 }}>
          <QuickAction icon={UserPlus} label="Register Household" href="/register" />
          <QuickAction icon={MapIcon} label="View Map" href="/map" />
          <QuickAction icon={Search} label="Search Household" href="/search" />
          <QuickAction icon={RefreshCw} label="Sync Data" href="/" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand },
  header: { backgroundColor: colors.forest, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { color: colors.white, fontSize: 17, fontWeight: '700' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.amber },
  area: { color: colors.white, fontSize: 15, fontWeight: '700', marginTop: 12 },
  municipality: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  body: { paddingHorizontal: 20, paddingBottom: 24 },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: -20,
  },
  locationText: { fontSize: 12, fontWeight: '700', color: colors.ink },
  statsGrid: { marginTop: 16, gap: 10 },
  statsRow: { flexDirection: 'row', gap: 10 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: colors.ink, marginTop: 20, marginBottom: 8 },
});
