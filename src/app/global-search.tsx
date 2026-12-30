
import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  SectionList,
  Pressable,
  StyleSheet,
} from 'react-native';

import { useChats } from '../context/ChatContext';

export default function GlobalSearchScreen() {
  const router = useRouter();
  const { chats, messagesByChat } = useChats();
  const [searchText, setSearchText] = useState('');

  const search = searchText.trim().toLowerCase();

  // chats that match by name
  const chatResults = search
    ? chats.filter((chat) => chat.name.toLowerCase().includes(search))
    : [];

  // chats that have a message with the searched text
  function findMessage(chatId: string) {
    return (messagesByChat[chatId] || []).find((message) =>
      message.text.toLowerCase().includes(search)
    );
  }

  const messageResults = search
    ? chats
        .filter((chat) => findMessage(chat.id))
        .map((chat) => ({ ...chat, message: findMessage(chat.id)?.text || '' }))
    : [];

  const sections = [
    { title: 'Chats', data: chatResults },
    { title: 'Messages', data: messageResults },
  ].filter((section) => section.data.length > 0);

  function openChat(id: string) {
    if (id.startsWith('channel-')) {
      router.push({
        pathname: '/channel-feed',
        params: { id },
      });
    } else if (id.startsWith('group-')) {
      router.push({
        pathname: '/group-chat',
        params: { id },
      });
    } else {
      router.push({
        pathname: '/private-chat',
        params: { id },
      });
    }
  }

  function renderResult({
    item,
  }: {
    item: (typeof chats)[number];
  }) {
    let chatType = 'Chat';

    if (item.id.startsWith('group-')) {
      chatType = 'Group';
    } else if (item.id.startsWith('channel-')) {
      chatType = 'Channel';
    }

    return (
      <Pressable
        style={styles.resultItem}
        onPress={() => openChat(item.id)}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.avatar}
          </Text>
        </View>

        <View style={styles.details}>
          <Text style={styles.name}>{item.name}</Text>

          <Text style={styles.message}>
            {item.message || 'No messages yet'}
          </Text>

          <Text style={styles.type}>{chatType}</Text>
        </View>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <Text style={styles.title}>Search</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search chats and messages"
        value={searchText}
        onChangeText={setSearchText}
        autoFocus
      />

      <SectionList
        sections={sections}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={renderResult}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {search ? 'No results found' : 'Search for chats and messages'}
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 15,
  },
  header: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  backButton: {
    color: '#229ED9',
    fontSize: 15,
    marginRight: 20,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222',
  },
  searchInput: {
    height: 45,
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    margin: 15,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DDDDDD',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 5,
  },
  message: {
    fontSize: 14,
    color: '#707579',
  },
  type: {
    fontSize: 12,
    color: '#229ED9',
    marginTop: 4,
  },
  sectionHeader: { padding: 10, backgroundColor: '#F0F0F0', fontWeight: 'bold' },
  emptyText: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 40,
  },
});
