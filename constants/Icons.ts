import React from 'react';
import { ViewStyle } from 'react-native';
import { 
  MapIcon, SearchIcon, SettingsIcon, Edit2Icon, CameraIcon, ChevronRightIcon, PlusIcon,
  UserIcon, UsersIcon, HeartIcon, CalendarIcon, AwardIcon, LogOutIcon,
  DogIcon, BoneIcon, TreesIcon,
  BellIcon, CheckIcon, AlertCircleIcon, InfoIcon,
  MapPinIcon, NavigationIcon,
  MessageCircleIcon, MailIcon, PhoneIcon,
  Share2Icon, StarIcon, ActivityIcon,
  PawPrintIcon
} from 'lucide-react-native';

type IconComponent = React.ComponentType<{
  size?: number;
  color?: string;
  style?: ViewStyle;
}>;

// Icon mapping from our names to Lucide icon components
const iconMap: Record<string, IconComponent> = {
  // Navigation & Common Actions
  map: MapIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  edit: Edit2Icon,
  camera: CameraIcon,
  chevronRight: ChevronRightIcon,
  plus: PlusIcon,
  
  // Profile & User
  user: UserIcon,
  users: UsersIcon,
  heart: HeartIcon,
  calendar: CalendarIcon,
  award: AwardIcon,
  logOut: LogOutIcon,
  
  // Dog Related
  paw: PawPrintIcon,
  dogBowl: BoneIcon,
  park: TreesIcon,
  
  // Status & Notifications
  bell: BellIcon,
  check: CheckIcon,
  alert: AlertCircleIcon,
  info: InfoIcon,
  
  // Location
  mapPin: MapPinIcon,
  navigation: NavigationIcon,
  
  // Communication
  message: MessageCircleIcon,
  mail: MailIcon,
  phone: PhoneIcon,
  
  // Social
  share: Share2Icon,
  star: StarIcon,
  activity: ActivityIcon,
};

export type IconName = keyof typeof iconMap;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

// Export Icon component with memoization for performance
export const Icon = React.memo<IconProps>(({ 
  name, 
  size = 24, 
  color = '#000',
  style
}) => {
  const IconComponent = iconMap[name];
  return React.createElement(IconComponent, { size, color, style });
});
};
