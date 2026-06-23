import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { colors, radius } from '@/lib/theme';

export default function FormField({
  label,
  required,
  ...props
}: TextInputProps & { label: string; required?: boolean }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={{ color: colors.clay }}> *</Text>}
      </Text>
      <TextInput
        placeholderTextColor={colors.muted}
        style={styles.input}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 12, fontWeight: '700', color: colors.ink, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.ink,
  },
});
