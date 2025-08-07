import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { globalStyles, spacing, typography } from '../constants/AppStyles';
import { Colors } from '../constants/Colors';

export default function Screen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=3' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Jane Doe</Text>
        <Text style={styles.info}>@janedoe</Text>
        <Text style={styles.bio}>Dog lover. BarkApp enthusiast. Exploring the world one paw at a time.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.container,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    ...globalStyles.card,
    width: 320,
    alignItems: 'center',
  },
  avatar: {
    ...globalStyles.avatarLarge,
    marginBottom: spacing.md,
  },
  name: {
    ...typography.screenTitle,
    color: Colors.text.primary,
    marginBottom: spacing.xs,
  },
  info: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginBottom: spacing.sm,
  },
  bio: {
    ...typography.body,
    color: Colors.text.primary,
    textAlign: 'center',
  },
});
