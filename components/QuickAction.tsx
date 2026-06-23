import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, LucideIcon } from 'lucide-react-native';
import { colors, radius } from '@/lib/theme';

export default function QuickAction({
  icon: Icon,
  label,
  href,
}: {
  icon: LucideIcon;
  label: string;
  href: string;
}) {
  const router = useRouter();
  return (
    <TouchableOpacity style={styles.row} onPress={() => router.push(href as any)}>
      <View style={styles.left}>
        <View style={styles.iconWrap}>
          <Icon color={colors.forest} size={16} strokeWidth={2.2} />
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      <ChevronRight color={colors.muted} size={16} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.forestLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 14, fontWeight: '600', color: colors.ink },
});
