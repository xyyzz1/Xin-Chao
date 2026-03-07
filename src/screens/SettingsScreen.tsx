import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Dialog, List, Portal, Text, TextInput } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';

export default function SettingsScreen() {
  const { userSettings, updateUserSettings, sources } = useAppContext();
  const [username, setUsername] = useState(userSettings.username);
  const [avatar, setAvatar] = useState(userSettings.avatar);
  const [newSourceName, setNewSourceName] = useState('');
  const [newSourceColor, setNewSourceColor] = useState('#2196F3');
   const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);

  const handleSaveProfile = () => {
    updateUserSettings({ username, avatar });
  };

  const handleAddSource = () => {
    if (!newSourceName.trim()) return;
    const next = [...sources, { name: newSourceName.trim(), color: newSourceColor }];
    updateUserSettings({ customSources: next });
    setNewSourceName('');
  };

  const handleRemoveSource = (name: string) => {
    const next = sources.filter((s) => s.name !== name);
    updateUserSettings({ customSources: next });
  };

  const handleLogout = () => {
    setLogoutDialogVisible(true);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="titleLarge" style={styles.title}>
        设置
      </Text>

      <Text style={styles.sectionTitle}>账号信息</Text>
      <TextInput
        label="用户名"
        mode="outlined"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
      <TextInput
        label="头像地址（可选）"
        mode="outlined"
        value={avatar}
        onChangeText={setAvatar}
        style={styles.input}
      />
      <Button mode="contained" onPress={handleSaveProfile} style={styles.button}>
        保存账号信息
      </Button>

      <Text style={styles.sectionTitle}>来源管理</Text>
      {sources.map((s) => (
        <List.Item
          key={s.name}
          title={s.name}
          description={s.color}
          left={() => <View style={[styles.colorDot, { backgroundColor: s.color }]} />}
          right={() => (
            <Button onPress={() => handleRemoveSource(s.name)} compact>
              删除
            </Button>
          )}
        />
      ))}

      <TextInput
        label="新来源名称"
        mode="outlined"
        value={newSourceName}
        onChangeText={setNewSourceName}
        style={styles.input}
      />
      <TextInput
        label="颜色（十六进制，如 #FF9800）"
        mode="outlined"
        value={newSourceColor}
        onChangeText={setNewSourceColor}
        style={styles.input}
      />
      <Button mode="outlined" onPress={handleAddSource} style={styles.button}>
        添加来源
      </Button>

      <View style={styles.logoutSection}>
        <Button mode="contained-tonal" onPress={handleLogout}>
          退出登录
        </Button>
      </View>

      <Portal>
        <Dialog
          visible={logoutDialogVisible}
          onDismiss={() => setLogoutDialogVisible(false)}
        >
          <Dialog.Title>退出登录</Dialog.Title>
          <Dialog.Content>
            <Text>确定要退出当前账户吗？</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setLogoutDialogVisible(false)}>取消</Button>
            <Button
              onPress={() => {
                setLogoutDialogVisible(false);
                updateUserSettings({ isLoggedIn: false });
              }}
            >
              退出
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginBottom: 12,
  },
  colorDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    alignSelf: 'center',
  },
  logoutSection: {
    marginTop: 24,
    alignItems: 'flex-start',
  },
});


