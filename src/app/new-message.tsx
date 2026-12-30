
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

import { contacts } from '../data/chat-data';
import { useChats } from '../context/ChatContext';


export default function NewMessageScreen() {
  const router = useRouter();
  const { chats, addChat } = useChats();

  async function openChat(id: string) {
    const contact = contacts.find(
      (item) => item.id === id
    );

    if (!contact) return;

    let selectedChat = chats.find(
      (chat) => chat.name === contact.name
    );

    if (!selectedChat) {
      const newChatId = `contact-${id}`;

      selectedChat = {
        id: newChatId,
        name: contact.name,
        message: '',
        time: '',
        unread: 0,
        avatar: contact.avatar,
        pinned: false,
      };

      addChat(selectedChat);
    }

    router.push({
      pathname: '/private-chat',
      params: { id: selectedChat.id },
    });
  }

  function renderContact({
    item,
  }: {
    item: (typeof contacts)[number];
  }) {
    return (
      <Pressable
        style={styles.contactItem}
        onPress={() => openChat(item.id)}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.avatar}</Text>
        </View>

        <Text style={styles.contactName}>{item.name}</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <Text style={styles.title}>New Message</Text>
      </View>

      <Pressable
        style={styles.actionItem}
        onPress={() => router.push('/new-group-select')}
      >
        <View style={styles.actionIcon}>
          <Text style={styles.iconText}>+</Text>
        </View>
        <Text style={styles.actionText}>New Group</Text>
      </Pressable>

      <Pressable
        style={styles.actionItem}
        onPress={() => router.push('/new-channel')}
      >
        <View style={styles.actionIcon}>
          <Text style={styles.iconText}>+</Text>
        </View>
        <Text style={styles.actionText}>New Channel</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Contacts</Text>

      <FlatList
        data={contacts}
        renderItem={renderContact}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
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
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },
  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  iconText: {
    color: '#FFFFFF',
    fontSize: 25,
  },
  actionText: {
    fontSize: 16,
    color: '#229ED9',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#888888',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  contactName: {
    fontSize: 16,
    color: '#222222',
  },
});
