
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { useChats } from '../context/ChatContext';

const mediaItems = [
  { id: '1', caption: 'Sunrise', image: '🌅', date: 'Today, 10:30 AM' },
  { id: '2', caption: 'At the beach', image: '🏖️', date: 'Yesterday, 4:15 PM' },
  { id: '3', caption: 'Spring flower', image: '🌸', date: 'Yesterday, 2:20 PM' },
  { id: '4', caption: 'My cat', image: '🐱', date: 'Dec 20, 2026' },
  { id: '5', caption: 'In the park', image: '🌳', date: 'Dec 18, 2026' },
  { id: '6', caption: 'Birthday', image: '🎂', date: 'Dec 15, 2026' },
];

export default function MediaViewerScreen() {
  const router = useRouter();
  const { chats } = useChats();

  const { id, chatId } = useLocalSearchParams<{
    id?: string;
    chatId?: string;
  }>();

  const selectedChat = chats.find(
    (chat) => chat.id === String(chatId || '1')
  );

  const senderName = selectedChat?.name || 'Unknown User';

  const initialIndex = Math.max(
    0,
    mediaItems.findIndex((item) => item.id === String(id))
  );

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const currentMedia = mediaItems[currentIndex];

  function showPrevious() {
    setCurrentIndex(
      (currentIndex - 1 + mediaItems.length) % mediaItems.length
    );
    setIsFavorite(false);
    setShowMoreMenu(false);
    setShowShareModal(false);
  }

  function showNext() {
    setCurrentIndex((currentIndex + 1) % mediaItems.length);
    setIsFavorite(false);
    setShowMoreMenu(false);
    setShowShareModal(false);
  }

  function toggleFavorite() {
    setIsFavorite(!isFavorite);
    setShowMoreMenu(false);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>

        <View>
          <Text style={styles.senderName}>{senderName}</Text>
          <Text style={styles.date}>{currentMedia.date}</Text>
        </View>
      </View>

      <View style={styles.imageContainer}>
        <Pressable
          style={styles.arrowButton}
          onPress={showPrevious}
        >
          <Text style={styles.arrowText}>‹</Text>
        </Pressable>

        <View style={styles.imagePlaceholder}>
          <Text style={styles.image}>{currentMedia.image}</Text>
        </View>

        <Pressable
          style={styles.arrowButton}
          onPress={showNext}
        >
          <Text style={styles.arrowText}>›</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.counter}>{currentMedia.caption}</Text>

        <Text style={styles.counter}>
          {currentIndex + 1} / {mediaItems.length}
        </Text>

        <View style={styles.actions}>
          <Pressable
            style={styles.actionButton}
            onPress={() => {
              setShowMoreMenu(false);
              setShowShareModal(true);
            }}
          >
            <Text style={styles.actionIcon}>↗</Text>
            <Text style={styles.actionText}>Share</Text>
          </Pressable>

          <View style={styles.moreContainer}>
            {showMoreMenu && (
              <View style={styles.moreMenu}>
                <Pressable
                  style={styles.menuItem}
                  onPress={toggleFavorite}
                >
                  <Text style={styles.menuText}>
                    {isFavorite
                      ? 'Remove from Favorites'
                      : 'Add to Favorites'}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.menuItem}
                  onPress={() => setShowMoreMenu(false)}
                >
                  <Text style={styles.menuText}>Close</Text>
                </Pressable>
              </View>
            )}

            <Pressable
              style={styles.actionButton}
              onPress={() => setShowMoreMenu(!showMoreMenu)}
            >
              <Text style={styles.actionIcon}>⋮</Text>
              <Text style={styles.actionText}>More</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {showShareModal && (
        <View style={styles.modalBackground}>
          <View style={styles.shareModal}>
            <Text style={styles.modalTitle}>Share Media</Text>

            <Text style={styles.shareImage}>
              {currentMedia.image}
            </Text>

            <Text style={styles.modalText}>
              Shared from {senderName}
            </Text>

            <Text style={styles.modalDate}>
              {currentMedia.date}
            </Text>

            <Text style={styles.demoText}>
              This is a demo sharing feature.
            </Text>

            <Pressable
              style={styles.closeButton}
              onPress={() => setShowShareModal(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111820',
  },
  header: {
    height: 75,
    backgroundColor: '#1C2733',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    color: '#FFFFFF',
    fontSize: 15,
    marginRight: 20,
  },
  senderName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  date: {
    color: '#B0BEC5',
    fontSize: 12,
    marginTop: 4,
  },
  imageContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  imagePlaceholder: {
    flex: 1,
    height: 320,
    backgroundColor: '#263746',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  image: {
    fontSize: 110,
  },
  arrowButton: {
    width: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    color: '#FFFFFF',
    fontSize: 40,
  },
  footer: {
    padding: 18,
    alignItems: 'center',
  },
  counter: {
    color: '#FFFFFF',
    fontSize: 13,
    marginBottom: 18,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  actionButton: {
    alignItems: 'center',
    padding: 10,
  },
  actionIcon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 5,
  },
  moreContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  moreMenu: {
    position: 'absolute',
    bottom: 75,
    right: 0,
    width: 190,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 5,
    elevation: 5,
  },
  menuItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  menuText: {
    color: '#222222',
    fontSize: 14,
  },
  modalBackground: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  shareModal: {
    width: '100%',
    maxWidth: 350,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 20,
  },
  shareImage: {
    fontSize: 65,
    marginBottom: 15,
  },
  modalText: {
    fontSize: 15,
    color: '#333333',
    fontWeight: 'bold',
  },
  modalDate: {
    fontSize: 12,
    color: '#888888',
    marginTop: 7,
  },
  demoText: {
    fontSize: 12,
    color: '#888888',
    marginTop: 18,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#229ED9',
    paddingVertical: 11,
    paddingHorizontal: 35,
    borderRadius: 7,
    marginTop: 20,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
