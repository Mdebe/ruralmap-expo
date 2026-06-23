import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Crosshair, Camera, Check } from 'lucide-react-native';
import ScreenHeader from '@/components/ScreenHeader';
import FormField from '@/components/FormField';
import StepperField from '@/components/StepperField';
import { colors, radius } from '@/lib/theme';

export default function RegisterScreen() {
  const router = useRouter();
  const [occupants, setOccupants] = useState(5);
  const [gpsCaptured, setGpsCaptured] = useState(false);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    setSubmitted(true);
    setTimeout(() => router.replace('/'), 1100);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Register Household" />

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 }}>
        <FormField label="House Number" required placeholder="e.g. 1287" defaultValue="1287" />
        <FormField label="Surname" required placeholder="e.g. Ndlovu" defaultValue="Ndlovu" />
        <FormField label="Head of Household" required placeholder="Full name" defaultValue="Sabelo Ndlovu" />
        <FormField label="Phone Number" required keyboardType="phone-pad" placeholder="082 000 0000" defaultValue="082 456 7890" />

        <StepperField label="Number of Occupants" required value={occupants} onChange={setOccupants} />

        <FormField label="Village" required placeholder="e.g. Mandlazini Area" defaultValue="Mandlazini Area" />
        <FormField label="Ward" required placeholder="e.g. 18" defaultValue="18" />

        <TouchableOpacity
          style={[styles.outlineBtn, gpsCaptured && styles.outlineBtnActive]}
          onPress={() => setGpsCaptured(true)}
        >
          {gpsCaptured ? <Check color={colors.forest} size={16} /> : <Crosshair color={colors.forest} size={16} />}
          <Text style={styles.outlineBtnText}>
            {gpsCaptured ? 'Location Captured' : 'Capture GPS Location'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.outlineBtnInk, photoTaken && styles.outlineBtnInkActive]}
          onPress={() => setPhotoTaken(true)}
        >
          {photoTaken ? <Check color={colors.ink} size={16} /> : <Camera color={colors.ink} size={16} />}
          <Text style={styles.outlineBtnInkText}>{photoTaken ? 'Photo Added' : 'Take Photo'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>{submitted ? 'Saving…' : 'Save Household'}</Text>
        </TouchableOpacity>

        {submitted && (
          <Text style={styles.savedText}>Household saved &middot; redirecting to dashboard</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.sand },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.forest,
    borderRadius: radius.md,
    paddingVertical: 12,
    marginBottom: 12,
  },
  outlineBtnActive: { backgroundColor: colors.forestLight },
  outlineBtnText: { color: colors.forest, fontSize: 14, fontWeight: '700' },
  outlineBtnInk: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(22,36,29,0.5)',
    borderRadius: radius.md,
    paddingVertical: 12,
    marginBottom: 16,
  },
  outlineBtnInkActive: { backgroundColor: 'rgba(22,36,29,0.05)' },
  outlineBtnInkText: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  submitBtn: { backgroundColor: colors.forest, borderRadius: radius.md, paddingVertical: 14, alignItems: 'center' },
  submitText: { color: colors.white, fontSize: 14, fontWeight: '800' },
  savedText: { textAlign: 'center', color: colors.forest, fontSize: 12, fontWeight: '700', marginTop: 10 },
});
