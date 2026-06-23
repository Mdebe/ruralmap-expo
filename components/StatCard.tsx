import { View, Text, StyleSheet } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { colors, radius, shadow } from '@/lib/theme';

type Tone = 'forest' | 'amber' | 'clay' | 'ink';

const toneMap: Record<Tone, { bg: string; fg: string }> = {
  forest: { bg: colors.forestLight, fg: colors.forest },
  amber: { bg: colors.amberLight, fg: colors.amber },
  clay: { bg: colors.clayLight, fg: colors.clay },
  ink: { bg: colors.sand, fg: colors.ink },
};

export default function StatCard({
  icon: Icon,
  value,
  label,
  tone = 'forest',
}: {
  icon: LucideIcon;
  value: string | number;
  label: string;
  tone?: Tone;
}) {
  const t = toneMap[tone];
  return (
    <View style={[styles.card, shadow.card]}>
      <View style={[styles.iconWrap, { backgroundColor: t.bg }]}>
        <Icon color={t.fg} size={18} strokeWidth={2.2} />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
    gap: 6,
  },
  iconWrap: { width: 36, height: 36, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  value: { fontSize: 20, fontWeight: '800', color: colors.ink },
  label: { fontSize: 12, color: colors.muted },
});
