import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';

export default function MainScreen({ route, navigation }) {
  const userName = route?.params?.userName || 'UserX';

  const [fontsLoaded] = useFonts({
    Orbitron: require('../assets/fonts/Orbitron-Regular.ttf'),
    Poppins: require('../assets/fonts/Poppins-Regular.ttf'),
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Encabezado */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Hola, {userName} 👋</Text>
      </View>

      {/* Contenido principal */}
      <View style={styles.content}>
        <Text style={styles.title}>OMNIA</Text>

        <Text style={styles.description}>
          Aquí irá un texto introductorio o informativo sobre la app. Puedes
          modificarlo más tarde según lo que desees mostrar.
        </Text>

        <View style={styles.buttonContainer}>
          {/* 🟢 Botón que navega a TrackingScreen */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Tracking')}
          >
            <FontAwesome5
              name="truck"
              size={22}
              color="#141B23"
              style={styles.icon}
            />
            <Text style={styles.buttonText}>Rastrear Envío</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <MaterialIcons
              name="shopping-cart"
              size={24}
              color="#141B23"
              style={styles.icon}
            />
            <Text style={styles.buttonText}>Compras</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141B23',
    paddingTop: 60, // espacio para el header
    paddingHorizontal: 25,
  },
  header: {
    width: '100%',
    marginBottom: 30,
  },
  headerText: {
    color: '#FFFFFF',
    fontFamily: 'Poppins',
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Orbitron',
    fontSize: 36,
    color: '#00FFFF',
    marginBottom: 15,
  },
  description: {
    fontFamily: 'Poppins',
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  buttonContainer: {
    width: '100%',
    gap: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00FFFF',
    paddingVertical: 15,
    borderRadius: 10,
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#141B23',
    fontSize: 18,
    fontFamily: 'Poppins',
    fontWeight: 'bold',
  },
});
