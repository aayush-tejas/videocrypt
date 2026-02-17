import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <View style={styles.header}>
          <Ionicons name="videocam" size={80} color="#4F46E5" />
          <Text style={styles.title}>VideoCrypt</Text>
          <Text style={styles.subtitle}>Select Meeting Mode</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.modeButton, styles.masterButton]}
            onPress={() => router.push('/master')}
            activeOpacity={0.8}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="desktop" size={40} color="#fff" />
            </View>
            <Text style={styles.buttonTitle}>Master Mode</Text>
            <Text style={styles.buttonDescription}>Host and stream your meeting</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.modeButton, styles.userButton]}
            onPress={() => router.push('/user')}
            activeOpacity={0.8}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="people" size={40} color="#fff" />
            </View>
            <Text style={styles.buttonTitle}>User Mode</Text>
            <Text style={styles.buttonDescription}>Join and interact in meeting</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by VideoCrypt</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    marginTop: 8,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modeButton: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 20,
  },
  masterButton: {
    borderColor: '#4F46E5',
  },
  userButton: {
    borderColor: '#10B981',
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  buttonTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  buttonDescription: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#64748B',
  },
});