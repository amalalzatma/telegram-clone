import { View, Text, StyleSheet } from 'react-native';

import { useThemeSettings } from '../context/ThemeContext';

type MessageBubbleProps = {
  text: string;
  time: string;
  isMine: boolean;
  senderName?: string;
};

export default function MessageBubble({ text, time, isMine, senderName }: MessageBubbleProps) {
  const { selectedColor, selectedBackground, selectedFontSize } = useThemeSettings();
  const isDark = selectedBackground === '#263238';
  const textColor = isMine || isDark ? '#FFFFFF' : '#222222';

  // different name color for different people
  const nameColor = senderName && senderName.length % 2 === 0 ? '#E91E63' : '#229ED9';

  return (
    <View
      style={[
        styles.bubble,
        isMine ? styles.mine : styles.other,
        isDark && !isMine && { backgroundColor: '#455A64' },
        isMine && { backgroundColor: selectedColor },
      ]}
    >
      {senderName ? (
        <Text style={[styles.name, { color: nameColor }]}>{senderName}</Text>
      ) : null}
      <Text style={[styles.text, { color: textColor, fontSize: selectedFontSize }]}>{text}</Text>
      <Text style={[styles.time, (isMine || isDark) && { color: '#EEEEEE' }]}>
        {time}
        {isMine ? '  ✓✓' : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: '80%', padding: 11, borderRadius: 12, marginBottom: 12 },
  mine: { alignSelf: 'flex-end', backgroundColor: '#D9FDD3' },
  other: { alignSelf: 'flex-start', backgroundColor: '#F0F0F0' },
  name: { fontSize: 12, fontWeight: 'bold', marginBottom: 4 },
  text: { fontSize: 15, color: '#222222' },
  time: { fontSize: 10, color: '#777777', textAlign: 'right', marginTop: 5 },
});