
import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

import { useChats } from '../context/ChatContext';

export default function NewChannelScreen() {
  const router = useRouter();
  const { addChat } = useChats();

  const [channelName, setChannelName] = useState('');
  const [description, setDescription] = useState('');
  const [channelType, setChannelType] = useState('Public');
  const [error, setError] = useState('');

  function createChannel() {
    if (channelName.trim() === '') {
      setError('Please enter a channel name.');
      return;
    }

    setError('');

    const channelId = `channel-${Date.now()}`;

    const newChannel = {
      id: channelId,
      name: channelName.trim(),
      message: 'Channel created',
      time: 'Now',
      unread: 0,
      avatar: channelName.trim().charAt(0).toUpperCase(),
      pinned: false,
      type: 'channel',
      description: description.trim(),
      channelType: channelType,
    };

    addChat(newChannel);

    router.replace('/chat-list');
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>New Channel</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>C</Text>
        </View>

        <Text style={styles.pageTitle}>Create Channel</Text>

        <Text style={styles.subtitle}>
          Create a channel to share news and updates.
        </Text>

        <Text style={styles.label}>Channel Name</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter channel name"
          value={channelName}
          onChangeText={(text) => {
            setChannelName(text);
            setError('');
          }}
        />

        {error !== '' && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}

        <Text style={styles.label}>Description</Text>

        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Enter channel description"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>Channel Type</Text>

        <View style={styles.typeContainer}>
          <Pressable
            style={[
              styles.typeButton,
              channelType === 'Public' && styles.selectedType,
            ]}
            onPress={() => setChannelType('Public')}
          >
            <Text
              style={[
                styles.typeText,
                channelType === 'Public' && styles.selectedTypeText,
              ]}
            >
              Public
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.typeButton,
              channelType === 'Private' && styles.selectedType,
            ]}
            onPress={() => setChannelType('Private')}
          >
            <Text
              style={[
                styles.typeText,
                channelType === 'Private' && styles.selectedTypeText,
              ]}
            >
              Private
            </Text>
          </Pressable>
        </View>

        <Text style={styles.typeDescription}>
          {channelType === 'Public'
            ? 'Anyone can find and join this channel.'
            : 'Only invited people can join this channel.'}
        </Text>

        <Pressable
          style={styles.createButton}
          onPress={createChannel}
        >
          <Text style={styles.createButtonText}>
            Create Channel
          </Text>
        </Pressable>
      </View>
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
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backText: {
    color: '#229ED9',
    fontSize: 15,
    marginRight: 20,
  },
  headerTitle: {
    color: '#222222',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 22,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 15,
    marginBottom: 15,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  pageTitle: {
    color: '#222222',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#888888',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 25,
  },
  label: {
    color: '#333333',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F5F7',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 18,
  },
  descriptionInput: {
    height: 85,
    textAlignVertical: 'top',
  },
  errorText: {
    color: 'red',
    fontSize: 13,
    marginTop: -10,
    marginBottom: 15,
  },
  typeContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  typeButton: {
    flex: 1,
    padding: 13,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 9,
    alignItems: 'center',
    marginRight: 8,
  },
  selectedType: {
    backgroundColor: '#E5F4FC',
    borderColor: '#229ED9',
  },
  typeText: {
    color: '#666666',
    fontSize: 14,
  },
  selectedTypeText: {
    color: '#229ED9',
    fontWeight: 'bold',
  },
  typeDescription: {
    color: '#888888',
    fontSize: 12,
    marginBottom: 25,
  },
  createButton: {
    backgroundColor: '#229ED9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

