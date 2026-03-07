import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppContext } from '../context/AppContext';

export default function LoginScreen() {
  const { updateUserSettings } = useAppContext();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (phone.length < 6) {
      setError('请输入有效的手机号');
      return;
    }
    if (!password) {
      setError('请输入密码');
      return;
    }
    setError('');
    updateUserSettings({ isLoggedIn: true });
  };

  return (
    <LinearGradient
      colors={['#0c0c2d', '#1a1a40', '#0f0f30']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.background}
    >
      <View style={styles.calligraphyContainer}>
        <Text style={styles.calligraphy}>万息归巢</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.panel}>
          <View style={styles.header}>
            <Text variant="headlineMedium">信巢</Text>
            <Text style={styles.subtitle}>万千消息归一处，片刻宁静在此刻。</Text>
          </View>

          <TextInput
            label="📱 手机号"
            mode="outlined"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
          <TextInput
            label="🔒 密码"
            mode="outlined"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Button mode="contained" onPress={handleLogin} style={styles.button}>
            登 录
          </Button>

          <Button
            mode="text"
            onPress={() => Alert.alert('提示', '修改密码功能开发中')}
            compact
          >
            修改密码
          </Button>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  panel: {
    width: '100%',
    maxWidth: 380,
    alignSelf: 'center',
    padding: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  calligraphyContainer: {
    position: 'absolute',
    top: '18%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  calligraphy: {
    fontSize: 48,
    letterSpacing: 10,
    fontFamily: 'STKaiti',
    fontWeight: '700',
    color: '#FFD700',
    textShadowColor: 'rgba(255,255,255,0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 16,
  },
  subtitle: {
    marginTop: 8,
    color: '#666',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
    marginBottom: 8,
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
});


