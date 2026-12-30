import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useChats } from '../context/ChatContext';
import { useThemeSettings } from '../context/ThemeContext';
import MessageBubble from '../components/MessageBubble';

export default function PrivateChatScreen() {
  const router = useRouter();
  const { selectedBackground } = useThemeSettings();
  const { chats, messagesByChat, sendMessage: sendNewMessage } = useChats();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const chatId = String(id || '1');
  const selectedChat = chats.find((chat) => chat.id === chatId);
  const messages = messagesByChat[chatId] || [];

  const [messageText, setMessageText] = useState('');

  function sendMessage() {
    if (messageText.trim() === '') return;

    const newMessage = {
      id: String(Date.now()),
      text: messageText.trim(),
      time: 'Now',
      sender: 'me',
    };

    sendNewMessage(chatId, newMessage);
    setMessageText('');
  }

  function renderMessage({ item }: { item: (typeof messages)[number] }) {
    return (
      <MessageBubble text={item.text} time={item.time} isMine={item.sender === 'me'} />
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: selectedBackground }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <Pressable
          style={styles.profileButton}
          onPress={() =>
            router.push({ pathname: '/contact-profile', params: { id: chatId } })
          }
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{selectedChat?.avatar || 'S'}</Text>
          </View>

          <View>
            <Text style={styles.contactName}>{selectedChat?.name || 'Unknown User'}</Text>
            <Text style={styles.onlineText}>online</Text>
          </View>
        </Pressable>
      </View>

      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Message"
          value={messageText}
          onChangeText={setMessageText}
          multiline
        />

        <Pressable
          style={styles.sendButton}
          accessibilityRole="button"
          accessibilityLabel="Send message"
          onPress={sendMessage}
        >
          <Text style={styles.sendText}>➤</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8EEF2' },
  header: { height: 65, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  backButton: { color: '#229ED9', fontSize: 15, marginRight: 15 },
  profileButton: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#229ED9', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  avatarText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  contactName: { fontSize: 16, fontWeight: 'bold', color: '#222222' },
  onlineText: { fontSize: 12, color: '#229ED9', marginTop: 3 },
  messagesList: { padding: 15 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 10 },
  input: { flex: 1, minHeight: 42, maxHeight: 100, backgroundColor: '#F0F0F0', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, fontSize: 15 },
  sendButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#229ED9', alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  sendText: { color: '#FFFFFF', fontSize: 22 },
});