
import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

const countries = [
  { name: 'Palestine', code: '+970' },
  { name: 'Egypt', code: '+20' },
  { name: 'Jordan', code: '+962' },
  { name: 'Saudi Arabia', code: '+966' },
  { name: 'United Arab Emirates', code: '+971' },
];

export default function PhoneNumberScreen() {
  const router = useRouter();

  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showCountries, setShowCountries] = useState(false);

  const canContinue = phoneNumber.trim().length >= 7;

  function handleContinue() {
    if (!canContinue) return;

    router.push({
      pathname: '/verification-code',
      params: {
        phone: phoneNumber,
        code: selectedCountry.code,
      },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Phone Number</Text>

      <Text style={styles.description}>
        Please confirm your country code and enter your phone number.
      </Text>

      <Text style={styles.label}>Country</Text>

      <Pressable
        style={styles.countryButton}
        onPress={() => setShowCountries(!showCountries)}
      >
        <Text style={styles.countryText}>
          {selectedCountry.name} ({selectedCountry.code})
        </Text>
        <Text style={styles.arrow}>⌄</Text>
      </Pressable>

      {showCountries && (
        <View style={styles.countryList}>
          {countries.map((country) => (
            <Pressable
              key={country.code}
              style={styles.countryItem}
              onPress={() => {
                setSelectedCountry(country);
                setShowCountries(false);
              }}
            >
              <Text style={styles.countryText}>
                {country.name} ({country.code})
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={styles.label}>Phone Number</Text>

      <View style={styles.phoneInput}>
        <Text style={styles.countryCode}>
          {selectedCountry.code}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Phone number"
          keyboardType="phone-pad"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          maxLength={15}
        />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          !canContinue && styles.disabledButton,
          pressed && canContinue && styles.pressedButton,
        ]}
        disabled={!canContinue}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>Continue</Text>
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
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    color: '#707579',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 35,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 8,
  },
  countryButton: {
    height: 52,
    borderWidth: 1,
    borderColor: '#DADDE0',
    borderRadius: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  countryText: {
    fontSize: 15,
    color: '#222222',
  },
  arrow: {
    fontSize: 20,
    color: '#707579',
  },
  countryList: {
    borderWidth: 1,
    borderColor: '#DADDE0',
    borderRadius: 8,
    marginTop: -14,
    marginBottom: 22,
    overflow: 'hidden',
  },
  countryItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  phoneInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#229ED9',
    borderRadius: 8,
    paddingHorizontal: 14,
    marginBottom: 30,
  },
  countryCode: {
    fontSize: 16,
    color: '#222222',
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 52,
    fontSize: 16,
    color: '#222222',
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
  pressedButton: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
