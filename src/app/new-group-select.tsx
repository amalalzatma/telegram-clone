
import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { contacts } from '../data/chat-data';

export default function NewGroupSelectScreen() {
  const router = useRouter();

  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  const [query, setQuery] = useState('');
  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(query.toLowerCase())
  );

  function toggleMember(id: string) {
    if (selectedMembers.includes(id)) {
      setSelectedMembers(
        selectedMembers.filter((memberId) => memberId !== id)
      );
    } else {
      setSelectedMembers([...selectedMembers, id]);
    }
  }

  function continueToDetails() {
    if (selectedMembers.length === 0) {
      return;
    }

    router.push({
      pathname: '/new-group-details',
      params: {
        members: selectedMembers.join(','),
      },
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>

        <Text style={styles.headerTitle}>New Group</Text>

        <Pressable
          onPress={continueToDetails}
          disabled={selectedMembers.length === 0}
        >
          <Text
            style={[
              styles.nextText,
              selectedMembers.length === 0 && styles.disabledText,
            ]}
          >
            Next
          </Text>
        </Pressable>
      </View>

      <View style={styles.selectionInfo}>
        <Text style={styles.selectionTitle}>
          Add Members
        </Text>

        <Text style={styles.selectionCount}>
          {selectedMembers.length} selected
        </Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search contacts"
        value={query}
        onChangeText={setQuery}
      />

      <ScrollView>
        {visibleContacts.map((contact) => {
          const isSelected = selectedMembers.includes(contact.id);

          return (
            <Pressable
              key={contact.id}
              style={styles.contactRow}
              onPress={() => toggleMember(contact.id)}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {contact.avatar}
                </Text>
              </View>

              <Text style={styles.contactName}>
                {contact.name}
              </Text>

              <View
                style={[
                  styles.checkbox,
                  isSelected && styles.selectedCheckbox,
                ]}
              >
                {isSelected && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Select people to add to your group.
        </Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  cancelText: {
    color: '#229ED9',
    fontSize: 15,
  },
  headerTitle: {
    color: '#222222',
    fontSize: 17,
    fontWeight: 'bold',
  },
  nextText: {
    color: '#229ED9',
    fontSize: 15,
    fontWeight: 'bold',
  },
  disabledText: {
    color: '#AAAAAA',
  },
  selectionInfo: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  selectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
  },
  selectionCount: {
    color: '#888888',
    fontSize: 13,
    marginTop: 5,
  },
  search: { backgroundColor: '#F0F0F0', borderRadius: 10, margin: 12, padding: 12 },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  avatar: {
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
  contactName: {
    flex: 1,
    color: '#222222',
    fontSize: 15,
  },
  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#AAAAAA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCheckbox: {
    backgroundColor: '#229ED9',
    borderColor: '#229ED9',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  footer: {
    padding: 15,
    backgroundColor: '#F8F8F8',
  },
  footerText: {
    color: '#888888',
    fontSize: 12,
    textAlign: 'center',
  },
});
