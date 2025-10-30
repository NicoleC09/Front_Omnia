import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Button,
} from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';

import logo from '../assets/images/logo-omnia.png';
import googleLogo from '../assets/images/google.png'; // 👈 agrega un ícono de Google en assets/images/

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [fontsLoaded] = useFonts({
    Orbitron: require('../assets/fonts/Orbitron-Regular.ttf'),
    Poppins: require('../assets/fonts/Poppins-Regular.ttf'),
  });

  const [userInfo, setUserInfo] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId:
      '794384892869-cruplltc9h3ttd2hqq6kcee5j5l9at26.apps.googleusercontent.com',
    androidClientId:
      '794384892869-t3p6q7on1mt0r410cr8qanh7o4h5vk2m.apps.googleusercontent.com',
    expoClientId:
      '794384892869-cruplltc9h3ttd2hqq6kcee5j5l9at26.apps.googleusercontent.com',
    prompt: 'select_account',
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      fetchUserInfo(authentication.accessToken);
    }
  }, [response]);

  const fetchUserInfo = async (token) => {
    const res = await fetch('https://www.googleapis.com/userinfo/v2/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const user = await res.json();
    setUserInfo(user);
  };

  const handleLogin = () => {
    // Aquí puedes manejar el login tradicional
    console.log('Iniciar sesión con:', email, password);
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Image source={logo} style={styles.logo} resizeMode="contain" />

      <Text style={styles.titulo}>Bienvenido!</Text>

      {/* 🟢 Caja de inicio de sesión tradicional */}
      <View style={styles.loginBox}>
        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.forgotButton}
          onPress={() => alert('Recuperar contraseña')}
        >
          <Text style={styles.forgotText}>Olvidé mi contraseña</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
        </TouchableOpacity>
      </View>

      {/* 🔵 Opción para iniciar sesión con Google */}
      <TouchableOpacity
        style={styles.googleButton}
        onPress={() => promptAsync()}
        disabled={!request}
      >
        <Image source={googleLogo} style={styles.googleIcon} />
        <Text style={styles.googleText}>Continuar con Google</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141B23',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  titulo: {
    fontFamily: 'Orbitron',
    fontSize: 26,
    color: '#00FFFF',
    marginBottom: 25,
  },
  loginBox: {
    width: '100%',
    backgroundColor: '#1E2732',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#141B23',
    color: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontFamily: 'Poppins',
  },
  loginButton: {
    backgroundColor: '#00FFFF',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#141B23',
    fontSize: 16,
    fontFamily: 'Poppins',
    fontWeight: 'bold',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  googleIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  googleText: {
    color: '#141B23',
    fontSize: 16,
    fontFamily: 'Poppins',
  },

  forgotButton: {
    marginTop: 5,
    marginBottom: 15,
  },

  forgotText: {
    color: '#00FFFF',
    fontFamily: 'Poppins',
    textAlign: 'center',
    textDecorationLine: 'underline', // subraya el texto
  },
});
