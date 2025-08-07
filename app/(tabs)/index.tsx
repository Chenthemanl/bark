// ============================================
// FEED SCREEN (HOME)
// ============================================
// app/(tabs)/index.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import {
    FlatList,
    Image,
    ListRenderItemInfo,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeScreen } from '../../components/SafeScreen';
import { spacing, typography } from '../../constants/AppStyles';
import { Colors } from '../../constants/Colors';

interface Post {
  id: string;
  user: string;
  time: string;
  content: string;
  image: string;
  likes: number;
  comments: number;
  shares: number;
}

export default function FeedScreen() {
  const router = useRouter();

  const posts = [
    {
      id: '1',
      user: 'Sophie Bennett',
      time: '2d',
      content: 'Enjoying a sunny afternoon at the park with my furry friend! #dogpark #goldenretriever #playtime',
      image: 'https://via.placeholder.com/400x300',
      likes: 23,
      comments: 12,
      shares: 3,
    },
    {
      id: '2',
      user: 'Mike Johnson',
      time: '5h',
      content: 'Looking for playdate buddies this weekend! My pup loves to play fetch 🎾',
      image: 'https://via.placeholder.com/400x300',
      likes: 45,
      comments: 8,
      shares: 2,
    },
  ];

  const renderPost = ({ item }: ListRenderItemInfo<Post>) => (
    <View style={styles.post}>
      <View style={styles.postHeader}>
        <Image
          source={{ uri: 'https://via.placeholder.com/40' }}
          style={styles.avatar}
        />
        <View style={styles.postInfo}>
          <Text style={styles.userName}>{item.user}</Text>
          <Text style={styles.postTime}>{item.time}</Text>
        </View>
      </View>
      
      <Text style={styles.postContent}>{item.content}</Text>
      
      <Image source={{ uri: item.image }} style={styles.postImage} />
      
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text>❤️ {item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text>💬 {item.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text>↗️ {item.shares}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeScreen style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.feedContainer}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  feedContainer: {
    paddingTop: 12,
  },
  post: {
    backgroundColor: Colors.surface,
    marginBottom: spacing.xs,
    overflow: 'hidden',
  },
  postHeader: {
    flexDirection: 'row',
    padding: spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: spacing.sm,
  },
  postInfo: {
    flex: 1,
  },
  userName: {
    ...typography.cardTitle,
    color: Colors.text.primary,
  },
  postTime: {
    ...typography.caption,
    color: Colors.text.secondary,
  },
  postContent: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    ...typography.body,
    lineHeight: 20,
    color: Colors.text.primary,
  },
  postImage: {
    width: '100%',
    height: 200,
  },
  postActions: {
    flexDirection: 'row',
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  actionButton: {
    marginRight: spacing.lg,
  },
});
