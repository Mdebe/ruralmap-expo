import { View, Text, StyleSheet } from 'react-native';
import { QrCode } from 'lucide-react-native';
import { colors, radius } from '@/lib/theme';

export default function DigitalAddressStamp({
  address,
  municipality = 'Municipality',
  area = 'Area',
  houseNumber = 'House No.',
  compact = false,
}: {
  address: string;
  municipality?: string;
  area?: string;
  houseNumber?: string;
  compact?: boolean;
}) {
  const parts = address.split('-');
  const labels = [municipality, area, houseNumber];

  return (
    <View style={styles.wrap}>
      {!compact && (
        <View style={styles.qrBox}>
          <QrCode color={colors.white} size={28} />
        </View>
      )}
      <View style={{ flex: 1 }}>
        <Text style={styles.address}>{address}</Text>
        <View style={styles.partsRow}>
          {parts.map((p, i) => (
            <View key={i} style={{ marginRight: 12 }}>
              <Text style={styles.partCode}>{p}</Text>
              <Text style={styles.partLabel}>{labels[i]}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(14,124,74,0.4)',
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    padding: 16,
  },
  qrBox: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  address: { fontFamily: 'Courier', fontSize: 18, fontWeight: '700', color: colors.ink, letterSpacing: 1 },
  partsRow: { flexDirection: 'row', marginTop: 6 },
  partCode: { fontFamily: 'Courier', fontSize: 10, fontWeight: '700', color: colors.forest },
  partLabel: { fontSize: 10, color: colors.muted },
});
