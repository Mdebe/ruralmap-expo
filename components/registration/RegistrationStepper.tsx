import { View, StyleSheet } from 'react-native';
import { colors } from '@/lib/theme';

interface Props {
  currentStep: number;
  totalSteps: number;
}

export default function RegistrationStepper({
  currentStep,
  totalSteps,
}: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            currentStep >= index + 1 &&
              styles.activeDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginVertical: 16,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: '#D5D5D5',
  },

  activeDot: {
    backgroundColor: colors.forest,
  },
});