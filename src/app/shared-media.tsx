
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { useChats } from '../context/ChatContext';

const mediaItems = [
  { id: '1', icon: '🌅', date: 'Today' },
  { id: '2', icon: '🏖️', date: 'Yesterday' },
  { id: '3', icon: '🌸', date: 'Yesterday' },
  { id: '4', icon: '🐱', date: 'Dec 20' },
  { id: '5', icon: '🌳', date: 'Dec 18' },
  { id: '6', icon: '🎂', date: 'Dec 15' },
];

const fileItems = [
  { id: '1', name: 'Project.pdf', size: '2.5 MB' },
  { id: '2', name: 'Lecture Notes.docx', size: '1.2 MB' },
  { id: '3', name: 'Assignment.pdf', size: '850 KB' },
];

const linkItems = [
  { id: '1', title: 'React Native Documentation', url: 'reactnative.dev' },
  { id: '2', title: 'Expo Documentation', url: 'docs.expo.dev' },
];

export default function SharedMediaScreen() {
  const router = useRouter();
  const { chats } = useChats();

  const { id } = useLocalSearchParams<{ id?: string }>();
  const chatId = String(id || '1');

  const selectedChat = chats.find((chat) => chat.id === chatId);
  const chatName = selectedChat?.name || 'Unknown User';

  const [activeTab, setActiveTab] = useState('Media');

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={goBack}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <View>
          <Text style={styles.headerTitle}>Shared Media</Text>
          <Text style={styles.headerSubtitle}>{chatName}</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        {['Media', 'Files', 'Links'].map((tab) => (
          <Pressable
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab,
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'Media' && (
          <View style={styles.mediaGrid}>
            {mediaItems.map((item) => (
              <Pressable
                key={item.id}
                style={styles.mediaItem}
                onPress={() =>
                  router.push({
                    pathname: '/media-viewer',
                    params: {
                      id: item.id,
                      chatId: chatId,
                    },
                  })
                }
              >
                <Text style={styles.mediaIcon}>{item.icon}</Text>
                <Text style={styles.mediaDate}>{item.date}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {activeTab === 'Files' &&
          fileItems.map((file) => (
            <View key={file.id} style={styles.listItem}>
              <Text style={styles.fileIcon}>📄</Text>
              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>{file.name}</Text>
                <Text style={styles.itemSubtitle}>{file.size}</Text>
              </View>
            </View>
          ))}

        {activeTab === 'Links' &&
          linkItems.map((link) => (
            <View key={link.id} style={styles.listItem}>
              <Text style={styles.fileIcon}>🔗</Text>
              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>{link.title}</Text>
                <Text style={styles.itemSubtitle}>{link.url}</Text>
              </View>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backButton: {
    color: '#229ED9',
    fontSize: 15,
    marginRight: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 3,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#229ED9',
  },
  tabText: {
    color: '#888888',
    fontSize: 14,
  },
  activeTabText: {
    color: '#229ED9',
    fontWeight: 'bold',
  },
  content: {
    padding: 10,
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  mediaItem: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: '#E8F3F9',
    margin: '1%',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaIcon: {
    fontSize: 42,
  },
  mediaDate: {
    fontSize: 10,
    color: '#666666',
    marginTop: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  fileIcon: {
    fontSize: 27,
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    color: '#222222',
    fontWeight: '500',
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },
});
