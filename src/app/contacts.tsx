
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


export default function ContactsScreen() {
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
          <Text style={styles.avatarText}>
            {item.avatar}
          </Text>
        </View>

        <View style={styles.contactDetails}>
          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text
            style={[
              styles.status,
              item.status === 'online' && styles.online,
            ]}
          >
            {item.status}
          </Text>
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

        <Text style={styles.title}>Contacts</Text>
      </View>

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
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  contactDetails: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 5,
  },
  status: {
    fontSize: 13,
    color: '#888888',
  },
  online: {
    color: '#229ED9',
  },
});
