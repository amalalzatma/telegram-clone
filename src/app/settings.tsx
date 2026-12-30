
import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

const settingsItems = [
  {
    id: '1',
    icon: '🔔',
    title: 'Notifications',
    subtitle: 'Messages and sounds',
    details: 'Manage your message notifications and sounds.',
  },
  {
    id: '2',
    icon: '🔒',
    title: 'Privacy and Security',
    subtitle: 'Privacy settings',
    details: 'Your account privacy and security settings.',
  },
  {
    id: '3',
    icon: '💬',
    title: 'Chat Settings',
    subtitle: 'Messages and appearance',
    details: 'Change your chat appearance.',
  },
  {
    id: '4',
    icon: '📁',
    title: 'Data and Storage',
    subtitle: 'Storage usage',
    details: 'Manage your data and storage settings.',
  },
  {
    id: '5',
    icon: '❓',
    title: 'Help',
    subtitle: 'Ask questions and get help',
    details: 'Welcome to Telegram Demo Help.',
  },
];

export default function SettingsScreen() {
  const router = useRouter();

  const [notifications, setNotifications] = useState(true);
  const [selectedSetting, setSelectedSetting] = useState('');
  const [showLogout, setShowLogout] = useState(false);

  function openSetting(title: string) {
    if (title === 'Chat Settings') {
      router.push('/chat-appearance');
    } else {
      setSelectedSetting(title);
    }
  }

  function logout() {
    setShowLogout(false);
    router.replace('/');
  }

  const selectedItem = settingsItems.find(
    (item) => item.title === selectedSetting
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>

        <Text style={styles.userName}>User Name</Text>
        <Text style={styles.phoneNumber}>+970 599 123 456</Text>
        <Text style={styles.username}>@telegram_user</Text>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Account and App</Text>

        {settingsItems.map((item) => (
          <Pressable
            key={item.id}
            style={styles.settingRow}
            onPress={() => openSetting(item.title)}
          >
            <Text style={styles.settingIcon}>{item.icon}</Text>

            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>
                {item.title}
              </Text>

              <Text style={styles.settingSubtitle}>
                {item.subtitle}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { paddingHorizontal: 18 }]}>Notifications</Text>

      <View style={styles.notificationsSection}>
        <View style={styles.notificationInfo}>
          <Text style={styles.notificationTitle}>
            Notifications
          </Text>

          <Text style={styles.settingSubtitle}>
            Enable notifications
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

      <Pressable
        style={styles.logoutButton}
        onPress={() => setShowLogout(true)}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>

      <Text style={styles.version}>Telegram Demo v1.0</Text>

      {selectedItem && (
        <View style={styles.overlay}>
          <View style={styles.messageBox}>
            <Text style={styles.messageTitle}>
              {selectedItem.title}
            </Text>

            <Text style={styles.messageText}>
              {selectedItem.details}
            </Text>

            <Pressable
              style={styles.closeButton}
              onPress={() => setSelectedSetting('')}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      )}

      {showLogout && (
        <View style={styles.overlay}>
          <View style={styles.messageBox}>
            <Text style={styles.messageTitle}>Log Out</Text>

            <Text style={styles.messageText}>
              Are you sure you want to log out?
            </Text>

            <View style={styles.logoutActions}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setShowLogout(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.confirmButton}
                onPress={logout}
              >
                <Text style={styles.closeButtonText}>Log Out</Text>
              </Pressable>
            </View>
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
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  headerTitle: {
    color: '#222222',
    fontSize: 22,
    fontWeight: 'bold',
  },
  profileSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 25,
    marginBottom: 10,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 35,
    fontWeight: 'bold',
  },
  userName: {
    color: '#222222',
    fontSize: 19,
    fontWeight: 'bold',
  },
  phoneNumber: {
    color: '#666666',
    fontSize: 14,
    marginTop: 5,
  },
  username: {
    color: '#229ED9',
    fontSize: 13,
    marginTop: 4,
  },
  settingsSection: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#229ED9',
    fontSize: 14,
    fontWeight: 'bold',
    paddingVertical: 15,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  settingIcon: {
    fontSize: 23,
    marginRight: 15,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    color: '#222222',
    fontSize: 15,
  },
  settingSubtitle: {
    color: '#888888',
    fontSize: 12,
    marginTop: 4,
  },
  arrow: {
    color: '#AAAAAA',
    fontSize: 25,
  },
  notificationsSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  notificationInfo: {
    flex: 1,
  },
  notificationTitle: {
    color: '#222222',
    fontSize: 15,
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
  logoutButton: {
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    padding: 17,
    alignItems: 'center',
  },
  logoutText: {
    color: '#E53935',
    fontSize: 15,
    fontWeight: 'bold',
  },
  version: {
    color: '#AAAAAA',
    fontSize: 12,
    textAlign: 'center',
    marginVertical: 20,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  messageBox: {
    width: '100%',
    maxWidth: 330,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 22,
    alignItems: 'center',
  },
  messageTitle: {
    color: '#222222',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  messageText: {
    color: '#666666',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
  closeButton: {
    backgroundColor: '#229ED9',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 7,
    marginTop: 20,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  logoutActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  cancelText: {
    color: '#666666',
    fontSize: 14,
  },
  confirmButton: {
    backgroundColor: '#E53935',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 7,
  },
});
