import * as Icons from 'lucide-react-native';
import React from 'react';
import { ViewStyle } from 'react-native';

// All available icons from Lucide that we use in the app
export type IconName = 
  | 'Map'
  | 'Search'
  | 'Settings'
  | 'Edit2'
  | 'Camera'
  | 'ChevronRight'
  | 'Plus'
  | 'User'
  | 'Users'
  | 'Heart'
  | 'Calendar'
  | 'Award'
  | 'LogOut'
  | 'Dog'
  | 'Bell'
  | 'Check'
  | 'AlertCircle'
  | 'Info'
  | 'MapPin'
  | 'Navigation'
  | 'MessageCircle'
  | 'Mail'
  | 'Phone'
  | 'Share2'
  | 'Star'
  | 'Activity';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 24, 
  color = '#000',
  style
}) => {
  const IconComponent = Icons[name];
  return <IconComponent size={size} color={color} style={style} />;
};
