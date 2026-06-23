import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { colors, radius } from '@/lib/theme';

export default function StepperField({
  label,
  required,
  value,
  onChange,
  min = 1,
  max = 20,
}: {
  label: string;
  required?: boolean;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={{ color: colors.clay }}> *</Text>}
      </Text>
      <View style={styles.row}>
        <Text style={styles.value}>{value}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.btnOutline}
            onPress={() => onChange(Math.max(min, value - 1))}
            accessibilityLabel={`Decrease ${label}`}
          >
            <Minus color={colors.ink} size={14} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnFilled}
            onPress={() => onChange(Math.min(max, value + 1))}
            accessibilityLabel={`Increase ${label}`}
          >
            <Plus color={colors.white} size={14} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 12, fontWeight: '700', color: colors.ink, marginBottom: 6 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  value: { fontSize: 14, fontWeight: '700', color: colors.ink },
  btnRow: { flexDirection: 'row', gap: 8 },
  btnOutline: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnFilled: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
