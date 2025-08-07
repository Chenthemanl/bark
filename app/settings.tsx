// ============================================
// SETTINGS SCREEN
// ============================================
// app/settings.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = React.useState(true);
  const [location, setLocation] = React.useState(true);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        
        <TouchableOpacity style={styles.item}>
          <Text>👤</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Profile</Text>
            <Text style={styles.itemSubtitle}>Manage your profile information</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.item}>
          <Text>⚙️</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>App Preferences</Text>
            <Text style={styles.itemSubtitle}>Manage your app preferences</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.item}>
          <Text>🔒</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Privacy</Text>
            <Text style={styles.itemSubtitle}>Manage your privacy settings</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        
        <View style={styles.item}>
          <Text>🔔</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Push Notifications</Text>
            <Text style={styles.itemSubtitle}>Receive alerts about playdates</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#767577', true: '#10B981' }}
          />
        </View>
        
        <View style={styles.item}>
          <Text>📍</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Location Services</Text>
            <Text style={styles.itemSubtitle}>Allow app to access location</Text>
          </View>
          <Switch
            value={location}
            onValueChange={setLocation}
            trackColor={{ false: '#767577', true: '#10B981' }}
          />
        </View>
      </View>

      {/* Support Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        
        <TouchableOpacity style={styles.item}>
          <Text>❓</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Help Center</Text>
            <Text style={styles.itemSubtitle}>Get help with the app</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.item}>
          <Text>✉️</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Contact Us</Text>
            <Text style={styles.itemSubtitle}>Contact us for support</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.item}
          onPress={() => router.push('/report')}
        >
          <Text>🐛</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Report a Bug</Text>
            <Text style={styles.itemSubtitle}>Report a bug or issue</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Legal Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Legal</Text>
        
        <TouchableOpacity style={styles.item}>
          <Text>📄</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Terms of Service</Text>
            <Text style={styles.itemSubtitle}>Read our terms of service</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.item}>
          <Text>📄</Text>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>Privacy Policy</Text>
            <Text style={styles.itemSubtitle}>Read our privacy policy</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    fontSize: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: 'white',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemContent: {
    flex: 1,
    marginLeft: 15,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});
