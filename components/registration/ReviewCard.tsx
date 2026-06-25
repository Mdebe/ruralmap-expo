import { View, Text } from 'react-native';

export default function ReviewCard({
  formData,
}: any) {
  return (
    <View>
      <Text>
        Site Type: {formData.siteType}
      </Text>

      <Text>
        Head: {formData.headOfHousehold}
      </Text>

      <Text>
        Village: {formData.village}
      </Text>

      <Text>
        Occupants: {formData.occupants}
      </Text>
    </View>
  );
}