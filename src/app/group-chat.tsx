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

type ChatMessage = {
  id: string;
  text: string;
  time: string;
  sender: string;
  senderName?: string;
};

export default function GroupChatScreen() {
  const router = useRouter();
  const { selectedBackground } = useThemeSettings();
  const { chats, messagesByChat, sendMessage: sendNewMessage } = useChats();
  const { id } = useLocalSearchParams<{ id: string }>();

  const groupId = id || '';
  const selectedGroup = chats.find((chat) => chat.id === groupId);
  const messages: ChatMessage[] = messagesByChat[groupId] || [];

  const [messageText, setMessageText] = useState('');

  function sendMessage() {
    const text = messageText.trim();
    if (text === '') return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sender: 'me',
    };

    sendNewMessage(groupId, newMessage);
    setMessageText('');
  }

  function openGroupInformation() {
    router.push({ pathname: '/group-information', params: { id: groupId } });
  }

  function renderMessage({ item }: { item: ChatMessage }) {
    return (
      <MessageBubble
        text={item.text}
        time={item.time}
        isMine={item.sender === 'me'}
        senderName={item.senderName}
      />
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: selectedBackground }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.replace('/chat-list')}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <Pressable style={styles.headerDetails} onPress={openGroupInformation}>
          <Text style={styles.groupName}>{selectedGroup?.name || 'Group Chat'}</Text>
          <Text style={styles.groupSubtitle}>
            {selectedGroup?.members?.length || 0} members
          </Text>
        </Pressable>
      </View>

      <Text style={styles.date}>Today</Text>

      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No messages yet. Start the conversation!</Text>
        }
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Write a message..."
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
          <Text style={styles.sendButtonText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { height: 70, backgroundColor: '#229ED9', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 },
  backButton: { color: '#FFFFFF', fontSize: 15, marginRight: 15 },
  headerDetails: { flex: 1 },
  groupName: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  groupSubtitle: { color: '#E8F5FC', fontSize: 12, marginTop: 3 },
  date: { alignSelf: 'center', color: '#888888', fontSize: 12, marginTop: 10 },
  messagesList: { padding: 15, flexGrow: 1 },
  emptyText: { textAlign: 'center', color: '#888888', marginTop: 40 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', padding: 10, borderTopWidth: 1, borderTopColor: '#EEEEEE' },
  input: { flex: 1, minHeight: 42, maxHeight: 100, backgroundColor: '#F0F0F0', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, fontSize: 14 },
  sendButton: { backgroundColor: '#229ED9', paddingHorizontal: 17, paddingVertical: 12, borderRadius: 20, marginLeft: 8 },
  sendButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
});