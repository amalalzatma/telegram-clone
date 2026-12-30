
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

import { contacts } from '../data/chat-data';
import { useChats } from '../context/ChatContext';

export default function NewGroupDetailsScreen() {
  const router = useRouter();
  const { addChat } = useChats();

  const { members } = useLocalSearchParams<{
    members?: string;
  }>();

  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');

  const selectedMembers = members
    ? members.split(',').filter((id) => id !== '')
    : [];

  function createGroup() {
    if (groupName.trim() === '') {
      return;
    }

    if (selectedMembers.length === 0) {
      return;
    }

    const groupId = `group-${Date.now()}`;

    const newGroup = {
      id: groupId,
      name: groupName.trim(),
      message: 'Group created',
      time: 'Now',
      unread: 0,
      avatar: 'G',
      pinned: false,
      type: 'group',
      description: groupDescription.trim(),
      members: selectedMembers,
    };

    addChat(newGroup);

    router.replace({
      pathname: '/group-chat',
      params: { id: groupId },
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>New Group</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>G</Text>
        </View>

        <Text style={styles.pageTitle}>Group Details</Text>

        <Text style={styles.subtitle}>
          Choose a name and description for your group.
        </Text>

        <Text style={styles.label}>Group Name</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter group name"
          value={groupName}
          onChangeText={setGroupName}
        />

        <Text style={styles.label}>Description</Text>

        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Enter group description"
          value={groupDescription}
          onChangeText={setGroupDescription}
          multiline
        />

        <View style={styles.membersBox}>
          <Text style={styles.membersTitle}>Selected Members</Text>

          <Text style={styles.membersCount}>
            {selectedMembers.length} members selected
          </Text>

          {contacts
            .filter((contact) => selectedMembers.includes(contact.id))
            .map((contact) => (
              <Text key={contact.id} style={styles.membersCount}>
                {contact.name}
              </Text>
            ))}
        </View>

        <Pressable
          style={styles.createButton}
          onPress={createGroup}
        >
          <Text style={styles.createButtonText}>Create Group</Text>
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
  },
  content: {
    flex: 1,
    padding: 22,
    alignItems: 'center',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    marginBottom: 20,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
  },
  subtitle: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    backgroundColor: '#F3F5F7',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 22,
  },
  descriptionInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  membersBox: {
    width: '100%',
    backgroundColor: '#F3F5F7',
    padding: 15,
    borderRadius: 10,
    marginBottom: 25,
  },
  membersTitle: {
    color: '#222222',
    fontSize: 14,
    fontWeight: 'bold',
  },
  membersCount: {
    color: '#888888',
    fontSize: 13,
    marginTop: 6,
  },
  createButton: {
    width: '100%',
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
