import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Crosshair,
  Camera,
  Check,
  Home,
  Building2,
  Store,
  School,
  Church,
  Landmark,
  Wheat,
  MapPin,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react-native';

import { useRouter } from 'expo-router';
import ScreenHeader from '@/components/ScreenHeader';
import FormField from '@/components/FormField';
import StepperField from '@/components/StepperField';
import { colors, radius } from '@/lib/theme';

const siteTypes = [
  {
    id: 'house',
    label: 'House / Home',
    icon: Home,
  },
  {
    id: 'flat',
    label: 'Flat / Residence',
    icon: Building2,
  },
  {
    id: 'business',
    label: 'Tavern / Business',
    icon: Store,
  },
  {
    id: 'school',
    label: 'School',
    icon: School,
  },
  {
    id: 'church',
    label: 'Church',
    icon: Church,
  },
  {
    id: 'sports',
    label: 'Sports Ground',
    icon: Landmark,
  },
  {
    id: 'farm',
    label: 'Farm',
    icon: Wheat,
  },
  {
    id: 'other',
    label: 'Other',
    icon: MapPin,
  },
];

export default function RegisterScreen() {
  const router = useRouter();

  const [step, setStep] = useState(1);

  const [gpsCaptured, setGpsCaptured] = useState(false);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [occupants, setOccupants] = useState(5);

  const [siteType, setSiteType] = useState('house');

  const totalSteps = 5;

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  function handleSave() {
    router.replace('/');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Register Site" />

      <View style={styles.progressContainer}>
        {[1, 2, 3, 4, 5].map((item) => (
          <View
            key={item}
            style={[
              styles.progressDot,
              item <= step && styles.progressDotActive,
            ]}
          />
        ))}
      </View>

      <Text style={styles.stepLabel}>
        Step {step} of {totalSteps}
      </Text>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* STEP 1 */}
        {step === 1 && (
          <>
            <Text style={styles.title}>Capture GPS Location</Text>

            <Text style={styles.subtitle}>
              Capture the current location before continuing.
            </Text>

            <TouchableOpacity
              style={[
                styles.captureCard,
                gpsCaptured && styles.captureCardSuccess,
              ]}
              onPress={() => setGpsCaptured(true)}
            >
              {gpsCaptured ? (
                <Check size={44} color={colors.forest} />
              ) : (
                <Crosshair size={44} color={colors.forest} />
              )}

              <Text style={styles.captureTitle}>
                {gpsCaptured
                  ? 'Location Captured'
                  : 'Capture GPS Location'}
              </Text>

              <Text style={styles.captureSubtitle}>
                {gpsCaptured
                  ? 'Latitude and longitude stored'
                  : 'Tap to capture location'}
              </Text>
            </TouchableOpacity>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <Text style={styles.title}>Select Site Type</Text>

            <Text style={styles.subtitle}>
              Choose the type of location being registered.
            </Text>

            <View style={styles.grid}>
              {siteTypes.map((item) => {
                const Icon = item.icon;

                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.siteCard,
                      siteType === item.id && styles.siteCardActive,
                    ]}
                    onPress={() => setSiteType(item.id)}
                  >
                    <Icon
                      size={28}
                      color={
                        siteType === item.id
                          ? colors.white
                          : colors.forest
                      }
                    />

                    <Text
                      style={[
                        styles.siteCardText,
                        siteType === item.id &&
                          styles.siteCardTextActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <Text style={styles.title}>Property Photo</Text>

            <Text style={styles.subtitle}>
              Capture a photo of the site.
            </Text>

            <TouchableOpacity
              style={[
                styles.captureCard,
                photoTaken && styles.captureCardSuccess,
              ]}
              onPress={() => setPhotoTaken(true)}
            >
              {photoTaken ? (
                <Check size={44} color={colors.forest} />
              ) : (
                <Camera size={44} color={colors.forest} />
              )}

              <Text style={styles.captureTitle}>
                {photoTaken
                  ? 'Photo Captured'
                  : 'Take Site Photo'}
              </Text>

              <Text style={styles.captureSubtitle}>
                {photoTaken
                  ? 'Image attached successfully'
                  : 'Tap to capture image'}
              </Text>
            </TouchableOpacity>
          </>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <>
            <Text style={styles.title}>Household Information</Text>

            <FormField
              label="House Number"
              required
              placeholder="House Number"
            />

            <FormField
              label="Surname"
              required
              placeholder="Surname"
            />

            <FormField
              label="Head of Household"
              required
              placeholder="Full Name"
            />

            <FormField
              label="Phone Number"
              required
              keyboardType="phone-pad"
              placeholder="082 000 0000"
            />

            <StepperField
              label="Number of Occupants"
              required
              value={occupants}
              onChange={setOccupants}
            />

            <FormField
              label="Village"
              required
              placeholder="Village"
            />

            <FormField
              label="Ward"
              required
              placeholder="Ward Number"
            />
          </>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <>
            <Text style={styles.title}>Review Registration</Text>

            <View style={styles.summaryCard}>
              <SummaryRow
                label="GPS Location"
                value={gpsCaptured ? 'Captured' : 'Missing'}
              />

              <SummaryRow
                label="Site Type"
                value={siteType}
              />

              <SummaryRow
                label="Photo"
                value={photoTaken ? 'Captured' : 'Missing'}
              />

              <SummaryRow
                label="Occupants"
                value={occupants.toString()}
              />
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={previousStep}
          >
            <ChevronLeft size={18} color={colors.forest} />

            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        )}

        {step < totalSteps ? (
          <TouchableOpacity
            style={styles.nextButton}
            onPress={nextStep}
          >
            <Text style={styles.nextText}>Continue</Text>

            <ChevronRight
              size={18}
              color={colors.white}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Check size={18} color={colors.white} />

            <Text style={styles.nextText}>
              Save Registration
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.sand,
  },

  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },

  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: '#D7D7D7',
  },

  progressDotActive: {
    backgroundColor: colors.forest,
  },

  stepLabel: {
    textAlign: 'center',
    color: colors.forest,
    fontWeight: '700',
    marginTop: 10,
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 8,
  },

  subtitle: {
    color: '#666',
    marginBottom: 24,
    lineHeight: 22,
  },

  captureCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7E7E7',
  },

  captureCardSuccess: {
    borderColor: colors.forest,
    backgroundColor: '#F5FBF7',
  },

  captureTitle: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
  },

  captureSubtitle: {
    marginTop: 6,
    color: '#777',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  siteCard: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  siteCardActive: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },

  siteCardText: {
    marginTop: 10,
    textAlign: 'center',
    fontWeight: '700',
    color: colors.ink,
  },

  siteCardTextActive: {
    color: colors.white,
  },

  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: 20,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  summaryLabel: {
    fontWeight: '700',
    color: '#666',
  },

  summaryValue: {
    fontWeight: '800',
    color: colors.ink,
  },

  footer: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
    flexDirection: 'row',
    gap: 12,
  },

  backButton: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.forest,
    borderRadius: radius.md,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  backText: {
    color: colors.forest,
    fontWeight: '700',
  },

  nextButton: {
    flex: 2,
    backgroundColor: colors.forest,
    borderRadius: radius.md,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  saveButton: {
    flex: 1,
    backgroundColor: colors.forest,
    borderRadius: radius.md,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  nextText: {
    color: colors.white,
    fontWeight: '800',
  },
});