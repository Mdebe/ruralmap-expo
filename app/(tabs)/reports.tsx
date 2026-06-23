import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileBarChart2, Download } from 'lucide-react-native';
import ScreenHeader from '@/components/ScreenHeader';
import { stats } from '@/lib/mockData';
import { colors, radius } from '@/lib/theme';

const reports = [
  { name: 'Household Census Summary', period: 'June 2026' },
  { name: 'Ward 18 Verification Report', period: 'June 2026' },
  { name: 'Pending Households Audit', period: 'May 2026' },
  { name: 'Resident Headcount by Village', period: 'May 2026' },
];

export default function ReportsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Reports" />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 }}>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.totalHouses.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Total Houses</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.totalResidents.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Total Residents</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Available Reports</Text>
        <View style={styles.list}>
          {reports.map((r, i) => (
            <View key={r.name} style={[styles.item, i === reports.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={styles.iconWrap}>
                <FileBarChart2 color={colors.forest} size={16} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{r.name}</Text>
                <Text style={styles.itemPeriod}>{r.period}</Text>
              </View>
              <Download color={colors.muted} size={16} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statBox: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    paddingVertical: 14,
  },
  statValue: { fontSize: 18, fontWeight: '800', color: colors.ink },
  statLabel: { fontSize: 11, color: colors.muted, marginTop: 2 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: colors.muted, marginBottom: 8 },
  list: { borderWidth: 1, borderColor: colors.line, backgroundColor: colors.paper, borderRadius: radius.lg },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.forestLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemName: { fontSize: 13, fontWeight: '700', color: colors.ink },
  itemPeriod: { fontSize: 11, color: colors.muted, marginTop: 1 },
});
