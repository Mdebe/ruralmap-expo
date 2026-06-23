import { View, Text, StyleSheet } from 'react-native';
import { Check, Clock, X } from 'lucide-react-native';
import { HouseholdStatus } from '@/lib/mockData';
import { colors } from '@/lib/theme';

const config: Record<HouseholdStatus, { bg: string; fg: string; icon: typeof Check }> = {
  Verified: { bg: colors.forestLight, fg: colors.forest, icon: Check },
  Pending: { bg: colors.amberLight, fg: colors.amber, icon: Clock },
  Inactive: { bg: colors.clayLight, fg: colors.clay, icon: X },
};

export default function StatusBadge({ status }: { status: HouseholdStatus }) {
  const { bg, fg, icon: Icon } = config[status];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Icon color={fg} size={12} strokeWidth={3} />
      <Text style={[styles.text, { color: fg }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  text: { fontSize: 11, fontWeight: '700' },
});
