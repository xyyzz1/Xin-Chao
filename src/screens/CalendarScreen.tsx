import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { Calendar } from 'react-native-calendars';
import dayjs from 'dayjs';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { useNavigation } from '@react-navigation/native';
import { NewTaskModal } from '../components/NewTaskModal';

type NavProp = StackNavigationProp<RootStackParamList, 'MainTabs'>;

export default function CalendarScreen() {
  const navigation = useNavigation<NavProp>();
  const today = dayjs().format('YYYY-MM-DD');
  const [selectedDate, setSelectedDate] = useState(today);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>
        创建页
      </Text>
      <Calendar
        markedDates={{
          [selectedDate]: { selected: true, marked: true, selectedColor: '#2E7D32' },
        }}
        onDayPress={(day) => {
          setSelectedDate(day.dateString);
          navigation.navigate('DayDetail', { date: day.dateString });
        }}
      />
      <Text style={styles.tip}>点击特定日期查看当日到期任务</Text>
      <Button mode="contained" onPress={() => setModalVisible(true)} style={styles.button}>
        新建任务（当前日期）
      </Button>

      <NewTaskModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        initialDate={selectedDate}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 16,
  },
  tip: {
    marginTop: 12,
    color: '#666',
  },
  button: {
    marginTop: 16,
  },
});


