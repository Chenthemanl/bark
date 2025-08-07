// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Instagram, Menu } from 'lucide-react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../../components/Icon';
import { Colors } from '../../constants/Colors';

const HomeIcon = ({ color }: { color: string }) => (
  <Icon name="Activity" size={20} color={color} />
);

const MapIcon = ({ color }: { color: string }) => (
  <Icon name="Map" size={20} color={color} />
);

const MessagesIcon = ({ color }: { color: string }) => (
  <Icon name="MessageCircle" size={20} color={color} />
);

const ProfileIcon = ({ color }: { color: string }) => (
  <Icon name="User" size={20} color={color} />
);


export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.text.secondary,
        headerShown: true,
        headerStyle: {
          backgroundColor: Colors.background,
          height: 48,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitleStyle: {
          color: Colors.text.primary,
          fontSize: 18,
          fontFamily: 'PlusJakartaSans-Bold',
          textAlign: 'center',
        },
        headerTitleContainerStyle: {
          paddingTop: 24,
          paddingHorizontal: 16,
          paddingBottom: 8,
          alignItems: 'center',
          justifyContent: 'center',
        },
        headerLeftContainerStyle: {
          paddingTop: 24,
          paddingLeft: 16,
          paddingBottom: 8,
        },
        headerRightContainerStyle: {
          paddingTop: 24,
          paddingRight: 16,
          paddingBottom: 8,
        },
        headerLeft: () => (
          <Menu color={Colors.text.primary} size={24} style={{ marginLeft: 16, marginTop: 8 }} />
        ),
        headerRight: () => (
          <Instagram color={Colors.text.primary} size={24} style={{ marginRight: 16, marginTop: 8 }} />
        ),
        tabBarStyle: {
          height: 80 + insets.bottom,
          paddingBottom: insets.bottom,
          backgroundColor: Colors.surface,
          elevation: 0,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
          shadowOpacity: 0,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
        },
        tabBarItemStyle: {
          paddingVertical: 12,
          height: 80,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
          fontFamily: 'PlusJakartaSans-Medium',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Feed',
          headerTitle: 'Feed',
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          headerTitle: 'Map',
          tabBarIcon: ({ color }) => <MapIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          headerTitle: 'Messages',
          tabBarIcon: ({ color }) => <MessagesIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerTitle: 'Profile',
          tabBarIcon: ({ color }) => <ProfileIcon color={color} />,
        }}
      />
    </Tabs>
  );
}