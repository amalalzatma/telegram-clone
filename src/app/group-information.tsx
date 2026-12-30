
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { contacts } from '../data/chat-data';
import { useChats } from '../context/ChatContext';

export default function GroupInformationScreen() {
  const router = useRouter();
  const { chats } = useChats();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const selectedGroup = chats.find(
    (chat) => chat.id === String(id || '')
  ) as (typeof chats[number] & {
    description?: string;
    members?: string[];
  }) | undefined;

  const groupMembers = contacts.filter((contact) =>
    selectedGroup?.members?.includes(contact.id)
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Group Information</Text>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.groupAvatar}>
          <Text style={styles.groupAvatarText}>
            {selectedGroup?.avatar || 'G'}
          </Text>
        </View>

        <Text style={styles.groupName}>
          {selectedGroup?.name || 'Unknown Group'}
        </Text>

        <Text style={styles.memberCount}>
          {groupMembers.length} members
        </Text>

        <Text style={styles.groupId}>
          Group ID: {id || '1'}
        </Text>
      </View>

      <View style={styles.descriptionSection}>
        <Text style={styles.sectionTitle}>Description</Text>

        <Text style={styles.description}>
          {selectedGroup?.description || 'No description available.'}
        </Text>
      </View>

      <View style={styles.membersSection}>
        <Text style={styles.sectionTitle}>
          Members ({groupMembers.length})
        </Text>

        {groupMembers.map((member) => (
          <View key={member.id} style={styles.memberRow}>
            <View style={styles.memberAvatar}>
              <Text style={styles.avatarText}>
                {member.avatar}
              </Text>
            </View>

            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>
                {member.name}
                {member.id === groupMembers[0].id ? ' (admin)' : ''}
              </Text>

              <Text style={styles.memberStatus}>
                {member.status}
              </Text>
            </View>
          </View>
        ))}

        {groupMembers.length === 0 && (
          <Text style={styles.description}>
            No members found.
          </Text>
        )}
      </View>

      <Pressable
        style={styles.leaveButton}
        onPress={() => router.push({ pathname: '/shared-media', params: { id } })}
      >
        <Text style={styles.leaveText}>Shared Media</Text>
      </Pressable>

      <Pressable
        style={styles.leaveButton}
        onPress={() => router.back()}
      >
        <Text style={styles.leaveText}>Back to Group Chat</Text>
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
    marginRight: 18,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
  },
  profileSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 25,
    marginBottom: 10,
  },
  groupAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  groupAvatarText: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: 'bold',
  },
  groupName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
  },
  memberCount: {
    color: '#888888',
    fontSize: 14,
    marginTop: 5,
  },
  groupId: {
    color: '#AAAAAA',
    fontSize: 11,
    marginTop: 5,
  },
  descriptionSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#229ED9',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  description: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 22,
  },
  membersSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  memberAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#DCEEF7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#229ED9',
    fontSize: 18,
    fontWeight: 'bold',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    color: '#222222',
    fontSize: 15,
    fontWeight: '500',
  },
  memberStatus: {
    color: '#888888',
    fontSize: 12,
    marginTop: 4,
  },
  leaveButton: {
    margin: 18,
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    alignItems: 'center',
  },
  leaveText: {
    color: '#229ED9',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
