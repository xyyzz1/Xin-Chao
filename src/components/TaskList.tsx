import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { List, Text } from 'react-native-paper';
import { Swipeable } from 'react-native-gesture-handler';
import dayjs from 'dayjs';
import { Task, useAppContext } from '../context/AppContext';
import { EditTaskModal } from './EditTaskModal';

interface Props {
  tasks: Task[];
}

export function TaskList({ tasks }: Props) {
  const { removeTask, updateTask } = useAppContext();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const renderRightActions = (id: string) => (
    <View style={styles.deleteContainer}>
      <Text style={styles.deleteText}>删除</Text>
    </View>
  );

  const handleDelete = (id: string) => {
    Alert.alert('删除任务', '确定要删除这条待办吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '删除',
        style: 'destructive',
        onPress: () => removeTask(id),
      },
    ]);
  };

  const handleLongPress = (task: Task) => {
    updateTask(task.id, { isCompleted: !task.isCompleted });
  };

  return (
    <View>
      {tasks.map((task) => (
        <Swipeable
          key={task.id}
          renderRightActions={() => renderRightActions(task.id)}
          onSwipeableOpen={() => handleDelete(task.id)}
        >
          <List.Item
            title={`${dayjs(task.deadline).format('HH:mm')} ${task.summary ?? task.content}`}
            description={`来自：${task.source}`}
            onPress={() => setEditingTask(task)}
            onLongPress={() => handleLongPress(task)}
            titleStyle={task.isCompleted ? styles.completed : undefined}
          />
        </Swipeable>
      ))}

      <EditTaskModal
        visible={!!editingTask}
        task={editingTask}
        onDismiss={() => setEditingTask(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  deleteContainer: {
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#9E9E9E',
  },
});

