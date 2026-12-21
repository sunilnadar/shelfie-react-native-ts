import { useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback } from 'react-native';
import { Link } from 'expo-router';
import Spacer from '../../components/Spacer';
//Themed Components
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import ThemedButton from '../../components/ThemedButton';
import ThemedTextInput from '../../components/ThemedTextInput';

import { Colors } from '../../constants/Colors';
import useUser from '../../hooks/useUser';

const Login = () => {
  const [email, setEmail] = useState('bowser1@ninja.dev');
  const [password, setPassword] = useState('Test1234');
  const [ err, setErr ] = useState<Error | null>(null);
  const { user, login } = useUser();

  const handleLogin = async () => {
    setErr(null);
    console.info('> (auth) > login > Form Data >', email, password);
    try {
      await login(email, password);
    } catch (error) {
      setErr(error);
    }
    console.info('> (auth) > login > After Login >', user);
  };

  return (
    <TouchableWithoutFeedback onPress={() => {
      // Dismiss the keyboard when tapping outside of input fields
      Keyboard.dismiss();
    }}>
      <ThemedView style={styles.container}>
        <Spacer />
        <ThemedText style={styles.title} title={true}>
          Login to your account
        </ThemedText>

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

        <ThemedButton onPress={handleLogin}>
          <Text style={styles.btnText}>
            Login
          </Text>
        </ThemedButton>

        <Spacer/>
        {err && <Text style={styles.error}>{err.message}</Text>}

        <Spacer height={100} />

        <Link href="/register" style={styles.link}>
          <ThemedText style={{ textAlign: 'center' }}>
            Don't have an account? Register here
          </ThemedText>
        </Link>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default Login;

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
  btn: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 5,
  },
  btnPressed: {
    opacity: 0.8,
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