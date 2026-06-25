import {
  TouchableOpacity,
  Text,
} from 'react-native';

export default function SiteTypeCard({
  item,
  selected,
  onPress,
}: any) {
  const Icon = item.icon;

  return (
    <TouchableOpacity onPress={onPress}>
      <Icon size={26} />

      <Text>{item.label}</Text>
    </TouchableOpacity>
  );
}