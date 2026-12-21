import { useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback } from 'react-native';
import { Link, useRouter } from 'expo-router';
import Spacer from '../../components/Spacer';
//Themed Components
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import ThemedButton from '../../components/ThemedButton';
import ThemedTextInput from '../../components/ThemedTextInput';
import { Colors } from '../../constants/Colors';
import useUser from '../../hooks/useUser';

const Register = () => {
  const [email, setEmail] = useState('bowser2@ninja.dev');
  const [name, setName] = useState('Bowser 2');
  const [password, setPassword] = useState('Test1234');
  const [err, setErr] = useState<Error | null>(null);
  // const [confirmPassword, setConfirmPassword] = useState('');
  const { register } = useUser();
  const router = useRouter();

  const handleRegister = async () => {
    setErr(null);
    // if (password !== confirmPassword) {
    //   Alert.alert('Passwords do not match', 'Please make sure both password fields match.');
    //   return;
    // }

    console.info('> (auth) > register > Form Data >', email, '***********');
    try {
      await register(name, email, password);
      router.replace("/login");
      console.info('> (auth) > register > Registration Success >');
    } catch (error) {
      setErr(error);
    }
  };
  return (
    <TouchableWithoutFeedback onPress={() => {
      // Dismiss the keyboard when tapping outside of input fields
      Keyboard.dismiss();
    }}>
      <ThemedView style={styles.container}>
        <Spacer />
        <ThemedText style={styles.title} title={true}>
          Register for an account
        </ThemedText>

        <ThemedTextInput
          style={styles.emailInput}
          placeholder="Name"
          onChangeText={setName}
          value={name}
        />

        <ThemedTextInput
          style={styles.emailInput}
          placeholder="Email"
          keyboardType="email-address"
          onChangeText={setEmail}
          value={email}
        />

        <ThemedTextInput
          style={styles.passwordInput}
          placeholder="Password"
          secureTextEntry
          onChangeText={setPassword}
          value={password}
        />

        {/* <ThemedTextInput
          style={styles.passwordInput}
          placeholder="Confirm Password"
          secureTextEntry
          onChangeText={setConfirmPassword}
          value={confirmPassword}
        /> */}

        <ThemedButton onPress={handleRegister}>
          <Text style={styles.btnText}>
            Register
          </Text>
        </ThemedButton>

        <Spacer/>
        {err && <Text style={styles.error}>{err.message}</Text>}

        <Spacer height={100} />
        <Link href="/login" style={styles.link}>
          <ThemedText style={{ textAlign: 'center' }}>
            Already have an account? Login here
          </ThemedText>
        </Link>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 30
  },
  link: {
    textDecorationLine: 'underline',
  },
  btnText: {
    color: '#f2f2f2',
    textAlign: 'center',
  },
  emailInput: {
    width: '80%',
    marginBottom: 20,
  },
  passwordInput: {
    width: '80%',
    marginBottom: 20,
  },
  error: {
    color: Colors.warning,
    padding: 10,
    backgroundColor: '#f5c1c8',
    borderColor: Colors.warning,
    borderWidth: 1,
    borderRadius: 6,
    marginHorizontal: 10,
  }
});