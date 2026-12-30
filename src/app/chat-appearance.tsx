import { useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { useThemeSettings } from '../context/ThemeContext';

const colors = [
  '#229ED9',
  '#4CAF50',
  '#E91E63',
  '#9C27B0',
  '#FF9800',
  '#607D8B',
];

const backgrounds = [
  { id: '1', name: 'Light', color: '#E8EEF2' },
  { id: '2', name: 'White', color: '#FFFFFF' },
  { id: '3', name: 'Cream', color: '#FFF3E0' },
  { id: '4', name: 'Dark', color: '#263238' },
];

const fontSizes = [
  { id: '1', name: 'Small', size: 13 },
  { id: '2', name: 'Medium', size: 16 },
  { id: '3', name: 'Large', size: 19 },
];

export default function ChatAppearanceScreen() {
  const router = useRouter();

  const {
    selectedColor,
    setSelectedColor,
    selectedBackground,
    setSelectedBackground,
    selectedFontSize,
    setSelectedFontSize,
  } = useThemeSettings();

  const isDark = selectedBackground === '#263238';

  function saveSettings() {
    router.back();
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Chat Appearance</Text>
      </View>

      <View style={styles.previewSection}>
        <Text style={styles.sectionTitle}>Preview</Text>

        <View
          style={[
            styles.chatPreview,
            { backgroundColor: selectedBackground },
          ]}
        >
          <View style={[styles.otherMessage, isDark && { backgroundColor: '#455A64' }]}>
            <Text
              style={[
                styles.previewText,
                { fontSize: selectedFontSize },
                isDark && { color: '#FFFFFF' },
              ]}
            >
              Hello! How are you?
            </Text>
          </View>

          <View
            style={[
              styles.myMessage,
              { backgroundColor: selectedColor },
            ]}
          >
            <Text
              style={[
                styles.myPreviewText,
                { fontSize: selectedFontSize },
              ]}
            >
              I am fine, thank you!
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.optionSection}>
        <Text style={styles.sectionTitle}>Theme</Text>
        <Pressable style={styles.fontRow} onPress={() => setSelectedBackground('#E8EEF2')}>
          <Text style={styles.optionText}>Light</Text>
          <Text style={styles.selectedMark}>{isDark ? '' : '✓'}</Text>
        </Pressable>
        <Pressable style={styles.fontRow} onPress={() => setSelectedBackground('#263238')}>
          <Text style={styles.optionText}>Dark</Text>
          <Text style={styles.selectedMark}>{isDark ? '✓' : ''}</Text>
        </Pressable>
      </View>

      <View style={styles.optionSection}>
        <Text style={styles.sectionTitle}>Chat Colors</Text>

        <View style={styles.colorsContainer}>
          {colors.map((color) => (
            <Pressable
              key={color}
              style={[
                styles.colorOption,
                { backgroundColor: color },
                selectedColor === color && styles.selectedColor,
              ]}
              onPress={() => setSelectedColor(color)}
            >
              {selectedColor === color && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.optionSection}>
        <Text style={styles.sectionTitle}>Chat Background</Text>

        {backgrounds.map((background) => (
          <Pressable
            key={background.id}
            style={styles.backgroundRow}
            onPress={() =>
              setSelectedBackground(background.color)
            }
          >
            <View
              style={[
                styles.backgroundCircle,
                { backgroundColor: background.color },
              ]}
            />

            <Text style={styles.optionText}>
              {background.name}
            </Text>

            <Text style={styles.selectedMark}>
              {selectedBackground === background.color ? '✓' : ''}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.optionSection}>
        <Text style={styles.sectionTitle}>Message Text Size</Text>

        {fontSizes.map((font) => (
          <Pressable
            key={font.id}
            style={styles.fontRow}
            onPress={() => setSelectedFontSize(font.size)}
          >
            <Text
              style={[
                styles.optionText,
                { fontSize: font.size },
              ]}
            >
              {font.name}
            </Text>

            <Text style={styles.selectedMark}>
              {selectedFontSize === font.size ? '✓' : ''}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={styles.saveButton}
        onPress={saveSettings}
      >
        <Text style={styles.saveButtonText}>Save Changes</Text>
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
  backText: {
    color: '#229ED9',
    fontSize: 15,
    marginRight: 18,
  },
  headerTitle: {
    color: '#222222',
    fontSize: 18,
    fontWeight: 'bold',
  },
  previewSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#229ED9',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  chatPreview: {
    minHeight: 160,
    borderRadius: 12,
    padding: 15,
    justifyContent: 'space-around',
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    maxWidth: '85%',
  },
  myMessage: {
    alignSelf: 'flex-end',
    padding: 12,
    borderRadius: 12,
    maxWidth: '85%',
  },
  previewText: {
    color: '#222222',
  },
  myPreviewText: {
    color: '#FFFFFF',
  },
  optionSection: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 10,
  },
  colorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  colorOption: {
    width: 42,
    height: 42,
    borderRadius: 21,
    margin: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: '#222222',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backgroundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  backgroundCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    marginRight: 12,
  },
  optionText: {
    flex: 1,
    color: '#333333',
    fontSize: 15,
  },
  selectedMark: {
    color: '#229ED9',
    fontSize: 20,
    fontWeight: 'bold',
  },
  fontRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  saveButton: {
    backgroundColor: '#229ED9',
    margin: 18,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
