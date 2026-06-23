import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Menu, Bell, Filter } from 'lucide-react-native';
import { colors } from '@/lib/theme';

type Trailing = 'bell' | 'filter' | 'none';

export default function ScreenHeader({
  title,
  subtitle,
  leading = 'back',
  trailing = 'none',
  onTrailingPress,
}: {
  title: string;
  subtitle?: string;
  leading?: 'back' | 'menu' | 'none';
  trailing?: Trailing;
  onTrailingPress?: () => void;
}) {
  const router = useRouter();

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.left}>
          {leading === 'back' && (
            <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn} accessibilityLabel="Go back">
              <ArrowLeft color={colors.white} size={20} />
            </TouchableOpacity>
          )}
          {leading === 'menu' && (
            <TouchableOpacity style={styles.iconBtn} accessibilityLabel="Open menu">
              <Menu color={colors.white} size={20} />
            </TouchableOpacity>
          )}
          <Text style={styles.title}>{title}</Text>
        </View>
        {trailing === 'bell' && (
          <TouchableOpacity onPress={onTrailingPress} style={styles.iconBtn} accessibilityLabel="Notifications">
            <Bell color={colors.white} size={19} />
          </TouchableOpacity>
        )}
        {trailing === 'filter' && (
          <TouchableOpacity onPress={onTrailingPress} style={styles.iconBtn} accessibilityLabel="Filter">
            <Filter color={colors.white} size={19} />
          </TouchableOpacity>
        )}
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.forest, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconBtn: { padding: 4, borderRadius: 999 },
  title: { color: colors.white, fontSize: 17, fontWeight: '700' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 4 },
});
