import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import dayjs from 'dayjs';
import { useAppContext } from '../context/AppContext';
import { TaskList } from '../components/TaskList';

export default function HomeScreen() {
  const { tasks, userSettings } = useAppContext();
  const today = dayjs().format('YYYY-MM-DD');

  const todayTasks = tasks
    .filter((t) => dayjs(t.deadline).format('YYYY-MM-DD') === today)
    .sort((a, b) => dayjs(a.deadline).valueOf() - dayjs(b.deadline).valueOf());

  return (
    <View style={styles.container}>
      <Text variant="titleLarge">你好，@{userSettings.username}</Text>
      <Text style={styles.subtitle}>今日截止 ({today})</Text>

      {todayTasks.length === 0 ? (
        <View style={styles.empty}>
          <Text>今日暂无安排</Text>
        </View>
      ) : (
        <TaskList tasks={todayTasks} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 16,
  },
  empty: {
    marginTop: 24,
  },
});


