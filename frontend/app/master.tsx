import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function MasterScreen() {
  const router = useRouter();
  const [url, setUrl] = useState('');

  const handleJoin = () => {
    if (url.trim()) {
      router.push({
        pathname: '/meeting',
        params: { url: url.trim(), mode: 'master' },
      });
    }
  };

  const pasteDefaultUrl = () => {
    setUrl('https://www.videocrypt.com/website/IvsDemo/master_login?accessToken=YbYaQ2PU9VlGlWsmJiutDLjr7');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="desktop" size={40} color="#fff" />
            </View>
            <Text style={styles.title}>Master Mode</Text>
            <Text style={styles.subtitle}>Enter your master meeting URL to start streaming</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Meeting URL</Text>
            <TextInput
              style={styles.input}
              value={url}
              onChangeText={setUrl}
              placeholder="Paste your master URL here"
              placeholderTextColor="#64748B"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              multiline
            />

            <TouchableOpacity
              style={styles.sampleButton}
              onPress={pasteDefaultUrl}
            >
              <Ionicons name="link" size={16} color="#4F46E5" />
              <Text style={styles.sampleButtonText}>Use Sample Master URL</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.joinButton, !url.trim() && styles.joinButtonDisabled]}
              onPress={handleJoin}
              disabled={!url.trim()}
            >
              <Text style={styles.joinButtonText}>Start Streaming</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.info}>
            <Ionicons name="information-circle" size={20} color="#64748B" />
            <Text style={styles.infoText}>
              Master mode allows you to host and stream your meeting to participants
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  backButton: {
    marginTop: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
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
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  form: {
    marginBottom: 32,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    color: '#fff',
    borderWidth: 2,
    borderColor: '#334155',
    minHeight: 120,
    textAlignVertical: 'top',
  },
  sampleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingVertical: 8,
    gap: 8,
  },
  sampleButtonText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '600',
  },
  joinButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    gap: 8,
  },
  joinButtonDisabled: {
    backgroundColor: '#334155',
    opacity: 0.5,
  },
  joinButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  info: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 20,
  },
});