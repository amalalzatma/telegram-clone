import { useRouter } from 'expo-router';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

import { useChats } from '../context/ChatContext';

export default function ChatListScreen() {
  const router = useRouter();
  const { chats } = useChats();

  // pinned chats first, then the others
  const sortedChats = [
    ...chats.filter((chat) => chat.pinned),
    ...chats.filter((chat) => !chat.pinned),
  ];

  function openChat(chatId: string) {
    let screen: '/channel-feed' | '/group-chat' | '/private-chat';

    if (chatId.startsWith('channel-')) {
      screen = '/channel-feed';
    } else if (chatId.startsWith('group-')) {
      screen = '/group-chat';
    } else {
      screen = '/private-chat';
    }

    router.push({ pathname: screen, params: { id: chatId } });
  }

  function renderChat({ item }: { item: (typeof chats)[number] }) {
    return (
      <Pressable style={styles.chatItem} onPress={() => openChat(item.id)}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.avatar}</Text>
        </View>

        <View style={styles.chatDetails}>
          <View style={styles.topRow}>
            <Text style={styles.chatName}>
              {item.name}
              {item.pinned ? ' 📌' : ''}
              {item.muted ? ' 🔇' : ''}
            </Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>

          <View style={styles.bottomRow}>
            <Text style={styles.message} numberOfLines={1}>
              {item.message}
            </Text>

            {item.unread > 0 && (
              <View style={[styles.unreadBadge, item.muted && styles.mutedBadge]}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            )}
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Telegram</Text>

        <Pressable onPress={() => router.push('/settings')}>
          <Text style={styles.headerButton}>Settings</Text>
        </Pressable>
      </View>

      <Pressable onPress={() => router.push('/global-search')}>
        <View style={styles.searchInput}>
          <Text style={styles.searchPlaceholder}>Search chats and messages</Text>
        </View>
      </Pressable>

      <FlatList
        data={sortedChats}
        renderItem={renderChat}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No chats found</Text>}
      />

      <View style={styles.bottomBar}>
        <Pressable onPress={() => router.push('/contacts')}>
          <Text style={styles.bottomText}>Contacts</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/new-message')}>
          <Text style={styles.bottomText}>New Message</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/settings')}>
          <Text style={styles.bottomText}>Settings</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { height: 60, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 23, fontWeight: 'bold', color: '#229ED9' },
  headerButton: { fontSize: 15, color: '#229ED9' },
  searchInput: { height: 42, backgroundColor: '#F0F0F0', borderRadius: 10, marginHorizontal: 15, marginVertical: 10, paddingHorizontal: 14, justifyContent: 'center' },
  searchPlaceholder: { color: '#888888', fontSize: 15 },
  chatItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#DDDDDD' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#229ED9', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  chatDetails: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 },
  chatName: { fontSize: 16, fontWeight: 'bold', color: '#222222' },
  time: { fontSize: 12, color: '#888888' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  message: { fontSize: 14, color: '#777777', flex: 1, marginRight: 8 },
  unreadBadge: { minWidth: 21, height: 21, borderRadius: 11, backgroundColor: '#229ED9', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  mutedBadge: { backgroundColor: '#AAAAAA' },
  unreadText: { color: '#FFFFFF', fontSize: 11, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', color: '#888888', marginTop: 40 },
  bottomBar: { height: 60, borderTopWidth: 1, borderTopColor: '#EEEEEE', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  bottomText: { color: '#229ED9', fontSize: 13 },
});