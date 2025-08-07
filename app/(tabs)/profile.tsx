import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Icon } from '../../components/Icon';
import { SafeScreen } from '../../components/SafeScreen';
import { globalStyles, layouts, spacing, typography } from '../../constants/AppStyles';
import { Colors } from '../../constants/Colors';

export default function ProfileScreen() {
  const router = useRouter();
  
  const userData = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    location: 'San Francisco, CA',
    memberSince: 'January 2024',
    dogName: 'Max',
    dogBreed: 'Golden Retriever',
    dogAge: '3 years',
    playdatesCompleted: 47,
    friendsCount: 23,
    rating: 4.8,
    reviewsCount: 32,
  };

  return (
    <SafeScreen style={styles.container}>
      <ScrollView>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/150' }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editAvatarButton}>
            <Icon name="Camera" size={16} color={Colors.text.light} />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.name}>{userData.name}</Text>
        <Text style={styles.email}>{userData.email}</Text>
        <View style={styles.locationContainer}>
          <Icon name="MapPin" size={14} color={Colors.text.secondary} />
          <Text style={styles.location}>{userData.location}</Text>
        </View>
        
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <View style={styles.statNumberContainer}>
              <Icon name="Calendar" size={16} color={Colors.primary} />
              <Text style={styles.statNumber}>{userData.playdatesCompleted}</Text>
            </View>
            <Text style={styles.statLabel}>Playdates</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <View style={styles.statNumberContainer}>
              <Icon name="Users" size={16} color={Colors.primary} />
              <Text style={styles.statNumber}>{userData.friendsCount}</Text>
            </View>
            <Text style={styles.statLabel}>Friends</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <View style={styles.statNumberContainer}>
              <Icon name="Star" size={16} color={Colors.primary} />
              <Text style={styles.statNumber}>{userData.rating}</Text>
            </View>
            <Text style={styles.statLabel}>{userData.reviewsCount} Reviews</Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Dog Profile Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Dog</Text>
          <TouchableOpacity>
            <Icon name="Edit2" size={18} color={Colors.text.secondary} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.dogInfo}>
          <Image
            source={{ uri: 'https://via.placeholder.com/80' }}
            style={styles.dogAvatar}
          />
          <View style={styles.dogDetails}>
            <Text style={styles.dogName}>{userData.dogName}</Text>
            <Text style={styles.dogBreed}>{userData.dogBreed} • {userData.dogAge}</Text>
            <View style={styles.traits}>
              <View style={styles.trait}>
                <Text style={styles.traitText}>Friendly</Text>
              </View>
              <View style={styles.trait}>
                <Text style={styles.traitText}>Energetic</Text>
              </View>
              <View style={styles.trait}>
                <Text style={styles.traitText}>Playful</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Account Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Settings</Text>
        
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/nearby-friends')}
        >
          <Icon name="Users" size={20} color={Colors.primary} />
          <View style={styles.menuItemContent}>
            <Text style={styles.menuItemTitle}>Friends & Connections</Text>
            <Text style={styles.menuItemSubtitle}>Manage your network</Text>
          </View>
          <Text>›</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="Calendar" size={20} color={Colors.primary} />
          <View style={styles.menuItemContent}>
            <Text style={styles.menuItemTitle}>Member Since</Text>
            <Text style={styles.menuItemSubtitle}>{userData.memberSince}</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="Heart" size={20} color={Colors.primary} />
          <View style={styles.menuItemContent}>
            <Text style={styles.menuItemTitle}>Favorites</Text>
            <Text style={styles.menuItemSubtitle}>Saved parks and buddies</Text>
          </View>
          <Text>›</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/achievements')}
        >
          <Icon name="Award" size={20} color={Colors.primary} />
          <View style={styles.menuItemContent}>
            <Text style={styles.menuItemTitle}>Achievements</Text>
            <Text style={styles.menuItemSubtitle}>View your badges</Text>
          </View>
          <Text>›</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/settings')}
        >
          <Icon name="Settings" size={20} color={Colors.primary} />
          <View style={styles.menuItemContent}>
            <Text style={styles.menuItemTitle}>Settings</Text>
            <Text style={styles.menuItemSubtitle}>Privacy, notifications, help</Text>
          </View>
          <Text>›</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.container,
  },
  header: {
    backgroundColor: Colors.background,
    alignItems: 'center',
    marginBottom: spacing.sm,
    padding: spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    ...globalStyles.avatarLarge,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    width: 30,
    height: 30,
    borderRadius: 15,
    ...layouts.center,
  },
  name: {
    ...typography.screenTitle,
    color: Colors.text.primary,
    marginTop: spacing.sm,
  },
  email: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginTop: spacing.xs,
  },
  locationContainer: {
    ...layouts.row,
    marginTop: spacing.xs,
  },
  location: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginLeft: spacing.xs,
  },
  statsRow: {
    ...layouts.row,
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    backgroundColor: Colors.background,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statNumber: {
    ...typography.sectionHead,
    color: Colors.primary,
  },
  statLabel: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginTop: spacing.xs,
  },
  statDivider: {
    width: spacing.md,
    height: 30,
  },
  editButton: {
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: Colors.primary,
    borderRadius: 20,
  },
  editButtonText: {
    ...typography.buttonText,
    color: Colors.text.light,
  },
  section: {
    backgroundColor: Colors.background,
    marginBottom: spacing.sm,
    padding: spacing.lg,
  },
  sectionHeader: {
    ...layouts.rowSpaceBetween,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.sectionHead,
    color: Colors.text.primary,
  },
  dogInfo: {
    ...layouts.row,
  },
  dogAvatar: {
    ...globalStyles.avatar,
    marginRight: spacing.md,
  },
  dogDetails: {
    flex: 1,
  },
  dogName: {
    ...typography.cardTitle,
    color: Colors.text.primary,
  },
  dogBreed: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginTop: spacing.xs,
  },
  traits: {
    ...layouts.row,
    marginTop: spacing.sm,
  },
  trait: {
    backgroundColor: Colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: spacing.sm,
    marginRight: spacing.sm,
  },
  traitText: {
    ...typography.subhead,
    color: Colors.text.light,
  },
  menuItem: {
    ...layouts.rowSpaceBetween,
    padding: spacing.md,
    marginBottom: spacing.xs,
    backgroundColor: Colors.background,
  },
  menuItemContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  menuItemTitle: {
    ...typography.body,
    color: Colors.text.primary,
  },
  menuItemSubtitle: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginTop: spacing.xs,
  },
  logoutButton: {
    ...globalStyles.buttonSecondary,
    margin: spacing.lg,
    backgroundColor: '#ef4444',
  },
  logoutText: {
    ...typography.buttonText,
    color: Colors.text.light,
  },
});
