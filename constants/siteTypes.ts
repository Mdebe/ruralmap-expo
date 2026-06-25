import {
  Home,
  Building,
  Store,
  School,
  Church,
  Landmark,
  Trees,
  MapPin,
} from 'lucide-react-native';

export const SITE_TYPES = [
  {
    id: 'house',
    label: 'House / Home',
    icon: Home,
  },
  {
    id: 'flat',
    label: 'Flat / Residence',
    icon: Building,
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
    icon: Trees,
  },
  {
    id: 'other',
    label: 'Other',
    icon: MapPin,
  },
];