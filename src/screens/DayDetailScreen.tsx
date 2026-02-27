import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { useAppContext } from '../context/AppContext';
import dayjs from 'dayjs';
import { TaskList } from '../components/TaskList';

type DayDetailRouteProp = RouteProp<RootStackParamList, 'DayDetail'>;

interface Props {
  route: DayDetailRouteProp;
}

export default function DayDetailScreen({ route }: Props) {
  const { date } = route.params;
  const { tasks } = useAppContext();

  const dayTasks = tasks
    .filter((t) => dayjs(t.deadline).format('YYYY-MM-DD') === date)
    .sort((a, b) => dayjs(a.deadline).valueOf() - dayjs(b.deadline).valueOf());

  return (
    <View style={styles.container}>
      <Text variant="titleLarge">日期详情：{date}</Text>

      {dayTasks.length === 0 ? (
        <View style={styles.empty}>
          <Text>今日暂无安排</Text>
        </View>
      ) : (
        <TaskList tasks={dayTasks} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  empty: {
    marginTop: 24,
  },
});


