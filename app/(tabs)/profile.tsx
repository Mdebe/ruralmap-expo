import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LogOut, ShieldCheck, RefreshCw, Settings, ChevronRight } from 'lucide-react-native';
import ScreenHeader from '@/components/ScreenHeader';
import { colors, radius } from '@/lib/theme';

const menu = [
  { icon: ShieldCheck, label: 'Verification Permissions' },
  { icon: RefreshCw, label: 'Sync Status' },
  { icon: Settings, label: 'App Settings' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Profile" />

      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>TN</Text>
        </View>
        <Text style={styles.name}>Thandiwe Nkosi</Text>
        <Text style={styles.role}>Field Agent &middot; Mandlazini Area</Text>
      </View>

      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.list}>
          {menu.map(({ icon: Icon, label }, i) => (
            <TouchableOpacity
              key={label}
              style={[styles.item, i === menu.length - 1 && { borderBottomWidth: 0 }]}
            >
              <View style={styles.iconWrap}>
                <Icon color={colors.forest} size={16} />
              </View>
              <Text style={styles.itemLabel}>{label}</Text>
              <ChevronRight color={colors.muted} size={16} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logout}>
          <LogOut color={colors.clay} size={16} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand },
  avatarSection: { alignItems: 'center', gap: 6, paddingVertical: 24 },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.white, fontSize: 20, fontWeight: '800' },
  name: { fontSize: 15, fontWeight: '800', color: colors.ink },
  role: { fontSize: 12, color: colors.muted },
  list: { borderWidth: 1, borderColor: colors.line, backgroundColor: colors.paper, borderRadius: radius.lg },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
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
  itemLabel: { flex: 1, fontSize: 13, fontWeight: '700', color: colors.ink },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(200,85,61,0.4)',
    borderRadius: radius.md,
    paddingVertical: 12,
    marginTop: 16,
  },
  logoutText: { color: colors.clay, fontSize: 14, fontWeight: '700' },
});
