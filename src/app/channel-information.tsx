
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  StyleSheet,
} from 'react-native';

import { useChats } from '../context/ChatContext';

export default function ChannelInformationScreen() {
  const router = useRouter();
  const { chats, updateChat, deleteChat } = useChats();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const channelId = String(id || '');

  const selectedChannel = chats.find(
    (chat) => chat.id === channelId
  );

  const [channelName, setChannelName] = useState(
    selectedChannel?.name || ''
  );

  const [description, setDescription] = useState(
    selectedChannel?.description || ''
  );

  const [channelType, setChannelType] = useState(
    selectedChannel?.channelType || 'Public'
  );

  const [notifications, setNotifications] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] =
    useState(false);
  const [error, setError] = useState('');

  const channelAvatar =
    channelName.charAt(0).toUpperCase() || 'C';

  function saveChanges() {
    if (channelName.trim() === '') {
      setError('Please enter a channel name.');
      return;
    }

    const updatedChannel = {
      ...selectedChannel!,
      name: channelName.trim(),
      avatar: channelName.trim().charAt(0).toUpperCase(),
      description: description.trim(),
      channelType: channelType,
    };

    updateChat(updatedChannel);

    setChannelName(updatedChannel.name);
    setDescription(updatedChannel.description || '');
    setIsEditing(false);
    setError('');
  }

  function deleteChannel() {
    deleteChat(channelId);

    router.replace('/chat-list');
  }

  if (!selectedChannel) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorMessage}>
          Channel not found.
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => router.replace('/chat-list')}
        >
          <Text style={styles.backButtonText}>
            Back to Chats
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Channel Info</Text>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {channelAvatar}
          </Text>
        </View>

        {isEditing ? (
          <TextInput
            style={styles.editNameInput}
            value={channelName}
            onChangeText={setChannelName}
            placeholder="Channel name"
          />
        ) : (
          <Text style={styles.channelName}>
            {channelName}
          </Text>
        )}

        <Text style={styles.subscribers}>
          1,250 subscribers
        </Text>

        <Text style={styles.channelId}>
          t.me/{channelName.toLowerCase().replace(' ', '_')}
        </Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>
          Description
        </Text>

        {isEditing ? (
          <TextInput
            style={styles.descriptionInput}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter channel description"
            multiline
          />
        ) : (
          <Text style={styles.description}>
            {description || 'No description available.'}
          </Text>
        )}
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>
          Channel Type
        </Text>

        {isEditing ? (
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
        ) : (
          <Text style={styles.link}>
            {channelType}
          </Text>
        )}
      </View>

      {error !== '' && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Settings</Text>

        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingTitle}>
              Notifications
            </Text>

            <Text style={styles.settingSubtitle}>
              Receive channel notifications
            </Text>
          </View>

          <Pressable
            style={[
              styles.toggle,
              notifications && styles.toggleActive,
            ]}
            onPress={() => setNotifications(!notifications)}
          >
            <View
              style={[
                styles.toggleCircle,
                notifications && styles.toggleCircleActive,
              ]}
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.actionsSection}>
        {isEditing ? (
          <>
            <Pressable
              style={styles.actionRow}
              onPress={saveChanges}
            >
              <Text style={styles.editText}>
                Save Changes
              </Text>
            </Pressable>

            <Pressable
              style={styles.actionRow}
              onPress={() => {
                setChannelName(selectedChannel.name);
                setDescription(selectedChannel.description || '');
                setChannelType(
                  selectedChannel.channelType || 'Public'
                );
                setIsEditing(false);
                setError('');
              }}
            >
              <Text style={styles.cancelText}>
                Cancel Editing
              </Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            style={styles.actionRow}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.editText}>
              Edit Channel
            </Text>
          </Pressable>
        )}

        <Pressable
          style={styles.actionRow}
          onPress={() => setShowDeleteConfirmation(true)}
        >
          <Text style={styles.leaveText}>
            Leave Channel
          </Text>
        </Pressable>
      </View>

      {showDeleteConfirmation && (
        <View style={styles.confirmationSection}>
          <Text style={styles.confirmationTitle}>
            Delete Channel?
          </Text>

          <Text style={styles.confirmationText}>
            Are you sure you want to permanently delete this
            channel? This action cannot be undone.
          </Text>

          <View style={styles.confirmationButtons}>
            <Pressable
              style={styles.cancelButton}
              onPress={() => setShowDeleteConfirmation(false)}
            >
              <Text style={styles.cancelButtonText}>
                Cancel
              </Text>
            </Pressable>

            <Pressable
              style={styles.deleteButton}
              onPress={deleteChannel}
            >
              <Text style={styles.deleteButtonText}>
                Delete
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    height: 60,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButtonText: {
    color: '#229ED9',
    fontSize: 15,
    marginRight: 20,
  },
  headerTitle: {
    color: '#222222',
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 28,
    marginBottom: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
  },
  channelName: {
    color: '#222222',
    fontSize: 22,
    fontWeight: 'bold',
  },
  editNameInput: {
    width: '85%',
    backgroundColor: '#F3F5F7',
    borderRadius: 9,
    padding: 12,
    fontSize: 19,
    textAlign: 'center',
    marginBottom: 5,
  },
  subscribers: {
    color: '#888888',
    fontSize: 14,
    marginTop: 5,
  },
  channelId: {
    color: '#AAAAAA',
    fontSize: 11,
    marginTop: 6,
  },
  infoSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#229ED9',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    color: '#333333',
    fontSize: 14,
    lineHeight: 22,
  },
  descriptionInput: {
    backgroundColor: '#F3F5F7',
    borderRadius: 9,
    padding: 12,
    minHeight: 85,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  link: {
    color: '#229ED9',
    fontSize: 15,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  typeButton: {
    flex: 1,
    padding: 13,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 9,
    alignItems: 'center',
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
  settingsSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 10,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingTitle: {
    color: '#222222',
    fontSize: 15,
  },
  settingSubtitle: {
    color: '#888888',
    fontSize: 12,
    marginTop: 5,
  },
  toggle: {
    width: 48,
    height: 27,
    borderRadius: 15,
    backgroundColor: '#CCCCCC',
    justifyContent: 'center',
    padding: 3,
  },
  toggleActive: {
    backgroundColor: '#229ED9',
  },
  toggleCircle: {
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
  },
  toggleCircleActive: {
    alignSelf: 'flex-end',
  },
  actionsSection: {
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  actionRow: {
    padding: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  editText: {
    color: '#229ED9',
    fontSize: 15,
  },
  cancelText: {
    color: '#777777',
    fontSize: 15,
  },
  leaveText: {
    color: '#E53935',
    fontSize: 15,
  },
  errorText: {
    color: '#E53935',
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  errorMessage: {
    color: '#E53935',
    textAlign: 'center',
    marginTop: 40,
  },
  backButton: {
    backgroundColor: '#229ED9',
    padding: 12,
    margin: 20,
    borderRadius: 9,
    alignItems: 'center',
  },
  confirmationSection: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    margin: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  confirmationTitle: {
    color: '#222222',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  confirmationText: {
    color: '#666666',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 18,
  },
  confirmationButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  cancelButton: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#EEEEEE',
  },
  cancelButtonText: {
    color: '#444444',
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#E53935',
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
