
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

export default function ContactProfileScreen() {
  const router = useRouter();
  const { chats } = useChats();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const contactId = String(id || '1');

  const selectedContact = chats.find(
    (chat) => chat.id === contactId
  );

  const contactName = selectedContact?.name || 'Unknown User';
  const contactAvatar = selectedContact?.avatar || '?';

  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Contact Info</Text>
      </View>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {contactAvatar}
          </Text>
        </View>

        <Text style={styles.name}>{contactName}</Text>
        <Text style={styles.status}>online</Text>

        <Text style={styles.contactId}>
          Contact ID: {contactId}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.action}>
          <Text style={styles.actionIcon}>☎</Text>
          <Text style={styles.actionText}>Call</Text>
        </Pressable>

        <Pressable
          style={styles.action}
          onPress={() => router.back()}
        >
          <Text style={styles.actionIcon}>✉</Text>
          <Text style={styles.actionText}>Message</Text>
        </Pressable>

        <Pressable style={styles.action}>
          <Text style={styles.actionIcon}>🔔</Text>
          <Text style={styles.actionText}>Mute</Text>
        </Pressable>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Information</Text>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Mobile</Text>
          <Text style={styles.infoValue}>
            Not available
          </Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Username</Text>
          <Text style={styles.infoValue}>
            {'@' + contactName.toLowerCase().replace(' ', '_')}
          </Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Bio</Text>
          <Text style={styles.infoValue}>
            Hello! I am using Telegram.
          </Text>
        </View>
      </View>

      <Pressable
        style={styles.messageButton}
        onPress={() => setNotifications(!notifications)}
      >
        <Text style={styles.messageButtonText}>
          Notifications: {notifications ? 'On' : 'Off'}
        </Text>
      </Pressable>

      <Pressable
        style={styles.messageButton}
        onPress={() => router.push({ pathname: '/shared-media', params: { id: contactId } })}
      >
        <Text style={styles.messageButtonText}>Shared Media</Text>
      </Pressable>

      <Pressable
        style={styles.messageButton}
        onPress={() => router.back()}
      >
        <Text style={styles.messageButtonText}>
          Send Message
        </Text>
      </Pressable>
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
  profile: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 30,
    marginBottom: 10,
  },
  avatar: {
    width: 105,
    height: 105,
    borderRadius: 53,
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
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#222222',
  },
  status: {
    color: '#229ED9',
    fontSize: 14,
    marginTop: 5,
  },
  contactId: {
    color: '#888888',
    fontSize: 12,
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    marginBottom: 10,
  },
  action: {
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 24,
    color: '#229ED9',
    marginBottom: 6,
  },
  actionText: {
    color: '#229ED9',
    fontSize: 13,
  },
  infoSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#229ED9',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  infoItem: {
    marginBottom: 18,
  },
  infoLabel: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 15,
    color: '#222222',
  },
  messageButton: {
    backgroundColor: '#229ED9',
    margin: 18,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  messageButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
