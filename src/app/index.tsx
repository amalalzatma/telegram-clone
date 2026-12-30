
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoIcon}>➤</Text>
      </View>

      <Text style={styles.title}>Telegram</Text>

      <Text style={styles.description}>
        A simple, fast and secure messaging app.
        {'\n'}
        Connect with your friends and family.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/phone-number')}
      >
        <Text style={styles.buttonText}>Start Messaging</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#229ED9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },

  logoIcon: {
    color: '#FFFFFF',
    fontSize: 65,
    transform: [{ rotate: '-45deg' }],
    marginLeft: -8,
    marginTop: -5,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#229ED9',
    marginBottom: 16,
  },

  description: {
    fontSize: 16,
    color: '#707579',
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: 45,
  },

  button: {
    backgroundColor: '#229ED9',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
