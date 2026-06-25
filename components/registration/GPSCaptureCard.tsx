import { View, Text, TouchableOpacity } from 'react-native';
import { Crosshair, Check } from 'lucide-react-native';

interface Props {
  captured: boolean;
  onPress: () => void;
}

export default function GPSCaptureCard({
  captured,
  onPress,
}: Props) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View>
        {captured ? (
          <Check size={40} />
        ) : (
          <Crosshair size={40} />
        )}

        <Text>
          {captured
            ? 'Location Captured'
            : 'Capture GPS'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}