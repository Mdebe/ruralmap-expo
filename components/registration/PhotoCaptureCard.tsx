import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';

import { Camera } from 'lucide-react-native';

export default function PhotoCaptureCard({
  photoUri,
  onPress,
}: any) {
  if (photoUri) {
    return (
      <Image
        source={{ uri: photoUri }}
        style={{
          width: '100%',
          height: 220,
        }}
      />
    );
  }

  return (
    <TouchableOpacity onPress={onPress}>
      <Camera size={40} />
      <Text>Take Photo</Text>
    </TouchableOpacity>
  );
}