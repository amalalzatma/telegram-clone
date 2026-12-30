
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { useChats } from '../context/ChatContext';

const initialPosts = [
  {
    id: '1',
    text: 'Welcome to our Telegram channel!',
    date: 'Today, 10:30 AM',
    views: 1250,
    image: '',
    likes: 12,
  },
  {
    id: '2',
    text: 'Stay tuned for our latest news and updates.',
    date: 'Yesterday, 5:20 PM',
    views: 980,
    image: '🌅',
    likes: 30,
  },
  {
    id: '3',
    text: 'Thank you for being part of our community!',
    date: 'Dec 25, 2026',
    views: 1500,
    image: '',
    likes: 8,
  },
];

export default function ChannelFeedScreen() {
  const router = useRouter();
  const { chats } = useChats();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const channelId = String(id || '');
  const selectedChannel = chats.find(
    (chat) => chat.id === channelId
  );

  const channelName = selectedChannel?.name || 'Unknown Channel';
  const channelAvatar =
    selectedChannel?.avatar || channelName.charAt(0).toUpperCase();
  const channelDescription =
    selectedChannel?.description ||
    'Get the latest news and updates.';

  const [posts, setPosts] = useState(initialPosts);
  const [subscribed, setSubscribed] = useState(true);

  function addReaction(postId: string) {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.replace('/chat-list')}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <Pressable
          style={styles.channelInfo}
          onPress={() =>
            router.push({
              pathname: '/channel-information',
              params: { id: channelId },
            })
          }
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {channelAvatar}
            </Text>
          </View>

          <View>
            <Text style={styles.channelName}>
              {channelName}
            </Text>
            <Text style={styles.subscribers}>
              1,250 subscribers
            </Text>
          </View>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.channelDescription}>
          <Text style={styles.descriptionTitle}>
            Welcome to {channelName}
          </Text>

          <Text style={styles.descriptionText}>
            {channelDescription}
          </Text>
        </View>

        {posts.map((post) => (
          <View key={post.id} style={styles.post}>
            <Text style={styles.postChannel}>
              {channelName}
            </Text>

            {post.image !== '' && (
              <View style={styles.postImage}>
                <Text style={styles.postImageIcon}>{post.image}</Text>
              </View>
            )}

            <Text style={styles.postText}>
              {post.text}
            </Text>

            <Pressable style={styles.reaction} onPress={() => addReaction(post.id)}>
              <Text>👍 {post.likes}</Text>
            </Pressable>

            <View style={styles.postFooter}>
              <Text style={styles.postDate}>
                {post.date}
              </Text>

              <Text style={styles.views}>
                ◉ {post.views}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[
            styles.subscribeButton,
            subscribed && styles.subscribedButton,
          ]}
          onPress={() => setSubscribed(!subscribed)}
        >
          <Text
            style={[
              styles.subscribeText,
              subscribed && styles.subscribedText,
            ]}
          >
            {subscribed ? 'Joined Channel' : 'Join Channel'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EEF2',
  },
  header: {
    height: 70,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  backButton: {
    color: '#229ED9',
    fontSize: 15,
    marginRight: 15,
  },
  channelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  channelName: {
    color: '#222222',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subscribers: {
    color: '#888888',
    fontSize: 12,
    marginTop: 3,
  },
  content: {
    padding: 12,
  },
  channelDescription: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },
  descriptionTitle: {
    color: '#222222',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  descriptionText: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 20,
  },
  post: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  postChannel: {
    color: '#229ED9',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  postText: {
    color: '#222222',
    fontSize: 15,
    lineHeight: 23,
  },
  postImage: { height: 160, borderRadius: 10, backgroundColor: '#E8F3F9', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  postImageIcon: { fontSize: 70 },
  reaction: { alignSelf: 'flex-start', backgroundColor: '#E8F3F9', borderRadius: 15, paddingHorizontal: 12, paddingVertical: 6, marginTop: 10 },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 12,
    marginTop: 15,
  },
  postDate: {
    color: '#888888',
    fontSize: 11,
  },
  views: {
    color: '#888888',
    fontSize: 11,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  subscribeButton: {
    backgroundColor: '#229ED9',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  subscribedButton: {
    backgroundColor: '#E8F3F9',
  },
  subscribeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  subscribedText: {
    color: '#229ED9',
  },
});

