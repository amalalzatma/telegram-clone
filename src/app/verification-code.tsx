
import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

const DEMO_CODE = '12345';

export default function VerificationCodeScreen() {
  const router = useRouter();

  const { phone, code } = useLocalSearchParams<{
    phone?: string;
    code?: string;
  }>();

  const [verificationCode, setVerificationCode] = useState('');

  const [error, setError] = useState('');

  function handleVerify() {
    if (verificationCode === DEMO_CODE) {
      router.replace('/chat-list');
    } else {
      setError('The verification code is incorrect. Please try again.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verification Code</Text>

      <Text style={styles.description}>
        We sent a verification code to:
      </Text>

      <Text style={styles.phone}>
        {code || ''} {phone || ''}
      </Text>

      <Text style={styles.hint}>
        Enter the demo code to continue.
      </Text>

      <View style={styles.boxes}>
        {[0, 1, 2, 3, 4].map((index) => (
          <View key={index} style={styles.box}>
            <Text style={styles.digit}>{verificationCode[index] || ''}</Text>
          </View>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Enter verification code"
        keyboardType="number-pad"
        value={verificationCode}
        onChangeText={setVerificationCode}
        maxLength={5}
        accessibilityLabel="Verification code"
      />

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Text style={styles.demoCode}>
        Demo Code: {DEMO_CODE}
      </Text>

      <Pressable
        style={[
          styles.button,
          verificationCode.length !== 5 && styles.disabledButton,
        ]}
        disabled={verificationCode.length !== 5}
        onPress={handleVerify}
      >
        <Text style={styles.buttonText}>Verify</Text>
      </Pressable>

      <Pressable
        style={styles.editButton}
        onPress={() => router.back()}
      >
        <Text style={styles.editText}>Edit Phone Number</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 15,
    color: '#707579',
    textAlign: 'center',
  },
  phone: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#229ED9',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  hint: {
    fontSize: 15,
    color: '#707579',
    marginBottom: 12,
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: '#229ED9',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 5,
    color: '#222222',
  },
  boxes: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 12 },
  box: { width: 45, height: 52, borderWidth: 1, borderColor: '#229ED9', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  digit: { fontSize: 22, color: '#222222' },
  error: { color: 'red', textAlign: 'center', marginTop: 10 },
  demoCode: {
    color: '#707579',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 25,
  },
  button: {
    backgroundColor: '#229ED9',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  editButton: {
    alignItems: 'center',
    marginTop: 25,
  },
  editText: {
    color: '#229ED9',
    fontSize: 15,
  },
});
