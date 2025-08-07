// ============================================
// MESSAGES LIST SCREEN
// ============================================
// app/(tabs)/messages.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeScreen } from '../../components/SafeScreen';

export default function MessagesScreen() {
  const router = useRouter();

  const messages = [
    {
      id: '1',
      name: 'Alex',
      message: 'New message from Alex',
      time: '12:30 PM',
      avatar: 'https://via.placeholder.com/50',
      unread: true,
    },
    {
      id: '2',
      name: 'Sarah',
      message: 'Playdate invitation from Sarah',
      time: 'Yesterday',
      avatar: 'https://via.placeholder.com/50',
      unread: false,
    },
    {
      id: '3',
      name: 'Mark',
      message: 'Reminder: Playdate with Mark',
      time: '2 days ago',
      avatar: 'https://via.placeholder.com/50',
      unread: false,
    },
    {
      id: '4',
      name: 'Emily',
      message: 'New friend request from Emily',
      time: '3 days ago',
      avatar: 'https://via.placeholder.com/50',
      unread: false,
    },
    {
      id: '5',
      name: 'David',
      message: 'Playdate with David confirmed',
      time: '4 days ago',
      avatar: 'https://via.placeholder.com/50',
      unread: false,
    },
  ];

  const renderMessage = ({ item }) => (
    <TouchableOpacity
      style={styles.messageItem}
      onPress={() => router.push(`/chat/${item.id}`)}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.messageContent}>
        <Text style={[styles.name, item.unread && styles.unreadName]}>
          {item.name}
        </Text>
        <Text style={[styles.message, item.unread && styles.unreadMessage]}>
          {item.message}
        </Text>
      </View>
      <Text style={styles.time}>{item.time}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeScreen style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Barks</Text>
      </View>
      
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </SafeScreen>
  );
}

import { spacing, typography } from '../../constants/AppStyles';
import { Colors } from '../../constants/Colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: spacing.lg,
    backgroundColor: Colors.surface,
  },
  title: {
    ...typography.screenTitle,
    color: Colors.text.primary,
  },
  list: {
    paddingVertical: spacing.sm,
  },
  messageItem: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: Colors.surface,
    marginBottom: spacing.xs,
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: spacing.md,
  },
  messageContent: {
    flex: 1,
  },
  name: {
    ...typography.cardTitle,
    color: Colors.text.primary,
    marginBottom: spacing.xs,
  },
  unreadName: {
    fontWeight: 'bold',
  },
  message: {
    ...typography.body,
    color: Colors.text.secondary,
  },
  unreadMessage: {
    color: Colors.text.primary,
    fontWeight: '500',
  },
  time: {
    ...typography.caption,
    color: Colors.text.tertiary,
  },
});