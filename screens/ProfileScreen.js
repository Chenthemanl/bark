// This is the full code for: screens/ProfileScreen.js
// All navigation buttons have been temporarily disabled.

import {
  Avatar,
  AvatarImage,
  Badge,
  BadgeText,
  Box,
  Button,
  ButtonText,
  Divider,
  Heading,
  HStack,
  Icon,
  Pressable,
  ScrollView,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import {
  Award,
  Calendar,
  Camera,
  ChevronRight,
  Edit,
  Heart,
  LogOut,
  MapPin,
  Settings,
  Star,
  Users
} from 'lucide-react-native';
import React from 'react';

const ProfileScreen = ({ navigation }) => {
  // Sample user data - in a real app, this would come from your state management
  const userData = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    location: 'San Francisco, CA',
    memberSince: 'January 2024',
    dogName: 'Max',
    dogBreed: 'Golden Retriever',
    dogAge: '3 years',
    dogPersonality: ['Friendly', 'Energetic', 'Playful'],
    playdatesCompleted: 47,
    friendsCount: 23,
    rating: 4.8,
    reviewsCount: 32,
    profileImage: 'https://via.placeholder.com/150',
    dogImage: 'https://via.placeholder.com/150',
  };

  const ProfileSection = ({ icon, title, value, onPress, showArrow = false }) => (
    // We pass the onPress prop through to this Pressable component
    <Pressable onPress={onPress}>
      <HStack 
        space="md" 
        alignItems="center" 
        py="$3" 
        px="$4"
        bg="$white"
        borderRadius="$lg"
        mb="$2"
      >
        <Icon as={icon} size="xl" color="$gray600" />
        <VStack flex={1}>
          <Text fontSize="$xs" color="$gray500">{title}</Text>
          <Text fontSize="$sm" fontWeight="$medium" color="$gray900">{value}</Text>
        </VStack>
        {showArrow && <Icon as={ChevronRight} size="lg" color="$gray400" />}
      </HStack>
    </Pressable>
  );

  return (
    <Box flex={1} bg="$gray50">
      <ScrollView showsVerticalScrollIndicator={false}>
        <VStack space="lg" p="$4">
          {/* Profile Header */}
          <VStack space="md" alignItems="center" bg="$white" p="$6" borderRadius="$2xl">
            <Box position="relative">
              <Avatar size="2xl" borderColor="$primary500" borderWidth="$2">
                <AvatarImage source={{ uri: userData.profileImage }} alt={userData.name} />
              </Avatar>
              <Pressable 
                position="absolute" 
                bottom={0} 
                right={0} 
                bg="$primary500" 
                p="$2" 
                borderRadius="$full"
                borderWidth="$2"
                borderColor="$white"
              >
                <Icon as={Camera} size="sm" color="$white" />
              </Pressable>
            </Box>
            
            <VStack space="xs" alignItems="center">
              <Heading size="lg" color="$gray900">{userData.name}</Heading>
              <Text fontSize="$sm" color="$gray600">{userData.email}</Text>
              
              <HStack space="xs" alignItems="center" mt="$2">
                <Icon as={MapPin} size="sm" color="$gray500" />
                <Text fontSize="$sm" color="$gray500">{userData.location}</Text>
              </HStack>
            </VStack>

            {/* Stats Row */}
            <HStack space="xl" mt="$4">
              <VStack alignItems="center">
                <Text fontSize="$xl" fontWeight="$bold" color="$primary600">
                  {userData.playdatesCompleted}
                </Text>
                <Text fontSize="$xs" color="$gray600">Playdates</Text>
              </VStack>
              
              <Divider orientation="vertical" h="$12" />
              
              <VStack alignItems="center">
                <Text fontSize="$xl" fontWeight="$bold" color="$primary600">
                  {userData.friendsCount}
                </Text>
                <Text fontSize="$xs" color="$gray600">Friends</Text>
              </VStack>
              
              <Divider orientation="vertical" h="$12" />
              
              <VStack alignItems="center">
                <HStack space="xs" alignItems="center">
                  <Icon as={Star} size="sm" color="$yellow500" fill="$yellow500" />
                  <Text fontSize="$xl" fontWeight="$bold" color="$primary600">
                    {userData.rating}
                  </Text>
                </HStack>
                <Text fontSize="$xs" color="$gray600">{userData.reviewsCount} Reviews</Text>
              </VStack>
            </HStack>

            <Button
              size="sm"
              variant="outline"
              borderColor="$primary500"
              mt="$3"
              // The line below is disabled so the app doesn't crash. We'll fix it later.
              // onPress={() => navigation.navigate('EditProfile')}
            >
              <Icon as={Edit} size="sm" color="$primary500" mr="$2" />
              <ButtonText color="$primary500">Edit Profile</ButtonText>
            </Button>
          </VStack>

          {/* Dog Profile Section */}
          <VStack space="md" bg="$white" p="$4" borderRadius="$2xl">
            <HStack justifyContent="space-between" alignItems="center">
              <Heading size="md" color="$gray900">My Dog</Heading>
              <Pressable>
                <Icon as={Edit} size="lg" color="$primary500" />
              </Pressable>
            </HStack>
            
            <HStack space="md" alignItems="center">
              <Avatar size="lg" borderColor="$primary300" borderWidth="$1">
                <AvatarImage source={{ uri: userData.dogImage }} alt={userData.dogName} />
              </Avatar>
              
              <VStack flex={1} space="xs">
                <Text fontSize="$lg" fontWeight="$semibold" color="$gray900">
                  {userData.dogName}
                </Text>
                <Text fontSize="$sm" color="$gray600">
                  {userData.dogBreed} • {userData.dogAge}
                </Text>
                
                <HStack space="xs" flexWrap="wrap" mt="$1">
                  {userData.dogPersonality.map((trait, index) => (
                    <Badge key={index} variant="solid" bg="$primary100" size="sm">
                      <BadgeText color="$primary700">{trait}</BadgeText>
                    </Badge>
                  ))}
                </HStack>
              </VStack>
            </HStack>
          </VStack>

          {/* Account Settings */}
          <VStack space="xs">
            <Text fontSize="$sm" fontWeight="$semibold" color="$gray700" mb="$2" px="$2">
              Account Settings
            </Text>
            
            <ProfileSection
              icon={Users}
              title="Friends & Connections"
              value="Manage your network"
              // The line below is disabled so the app doesn't crash. We'll fix it later.
              // onPress={() => navigation.navigate('Friends')}
              showArrow
            />
            
            <ProfileSection
              icon={Calendar}
              title="Member Since"
              value={userData.memberSince}
            />
            
            <ProfileSection
              icon={Heart}
              title="Favorites"
              value="Saved parks and buddies"
              // The line below is disabled so the app doesn't crash. We'll fix it later.
              // onPress={() => navigation.navigate('Favorites')}
              showArrow
            />
            
            <ProfileSection
              icon={Award}
              title="Achievements"
              value="View your badges"
              // The line below is disabled so the app doesn't crash. We'll fix it later.
              // onPress={() => navigation.navigate('Achievements')}
              showArrow
            />
            
            <ProfileSection
              icon={Settings}
              title="Settings"
              value="Privacy, notifications, help"
              // The line below is disabled so the app doesn't crash. We'll fix it later.
              // onPress={() => navigation.navigate('Settings')}
              showArrow
            />
          </VStack>

          {/* Logout Button */}
          <Button
            size="md"
            variant="outline"
            borderColor="$red500"
            bg="$white"
            onPress={() => {
              // This button is safe because it doesn't use navigation.
              console.log('Logout pressed');
            }}
          >
            <Icon as={LogOut} size="md" color="$red500" mr="$2" />
            <ButtonText color="$red500">Log Out</ButtonText>
          </Button>
        </VStack>
      </ScrollView>
    </Box>
  );
};

export default ProfileScreen;