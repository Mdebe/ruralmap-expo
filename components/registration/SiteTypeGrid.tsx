import { View } from 'react-native';
import SiteTypeCard from './SiteTypeCard';
import { SITE_TYPES } from '@/constants/siteTypes';

export default function SiteTypeGrid({
  selected,
  onSelect,
}: any) {
  return (
    <View>
      {SITE_TYPES.map((item) => (
        <SiteTypeCard
          key={item.id}
          item={item}
          selected={selected === item.id}
          onPress={() => onSelect(item.id)}
        />
      ))}
    </View>
  );
}