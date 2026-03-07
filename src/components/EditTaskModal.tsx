import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Modal, Portal, Text, TextInput } from 'react-native-paper';
import dayjs from 'dayjs';
import { Task, useAppContext } from '../context/AppContext';
import { timeParser } from '../utils/timeParser';

interface Props {
  visible: boolean;
  task: Task | null;
  onDismiss: () => void;
}

export function EditTaskModal({ visible, task, onDismiss }: Props) {
  const { updateTask, sources } = useAppContext();
  const [source, setSource] = useState('');
  const [content, setContent] = useState('');
  const [manualDate, setManualDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [manualTime, setManualTime] = useState('23:59');
  const [parseMessage, setParseMessage] = useState<string | null>(null);

  useEffect(() => {
    if (visible && task) {
      setSource(task.source);
      setContent(task.content);
      const d = dayjs(task.deadline);
      if (d.isValid()) {
        setManualDate(d.format('YYYY-MM-DD'));
        setManualTime(d.format('HH:mm'));
      }
      setParseMessage(null);
    }
  }, [visible, task]);

  const handleChangeContent = (text: string) => {
    setContent(text);
    setParseMessage(null);
  };

  const handleParseTime = () => {
    const result = timeParser(content);
    if (!result) {
      setParseMessage('未能从文本中解析出时间，请手动设置。');
      return;
    }
    const d = dayjs(result);
    setManualDate(d.format('YYYY-MM-DD'));
    setManualTime(d.format('HH:mm'));
    setParseMessage(`解析出的时间：${d.format('YYYY-MM-DD HH:mm')}`);
  };

  const handleSubmit = () => {
    if (!task) return;
    if (!source.trim() || !content.trim()) {
      return;
    }
    const dt = dayjs(`${manualDate}T${manualTime}`);
    updateTask(task.id, {
      source: source.trim(),
      content: content.trim(),
      deadline: (dt.isValid() ? dt : dayjs()).toISOString(),
      // summary 将在 context 中基于 content 重新生成（保持逻辑集中）
    });
    onDismiss();
  };

  const suggestedSources = sources.map((s) => s.name).join(' / ');

  return (
    <Portal>
      <Modal visible={visible && !!task} onDismiss={onDismiss} contentContainerStyle={styles.modal}>
        <Text variant="titleMedium" style={styles.title}>
          编辑待办
        </Text>

        <TextInput
          label={`来源（如：${suggestedSources}）`}
          mode="outlined"
          value={source}
          onChangeText={setSource}
          style={styles.input}
        />

        <TextInput
          label="任务内容（自动解析时间）"
          mode="outlined"
          multiline
          value={content}
          onChangeText={handleChangeContent}
          style={styles.input}
        />

        <View style={styles.parseRow}>
          <Button mode="outlined" onPress={handleParseTime} compact>
            解析时间
          </Button>
          {parseMessage ? <Text style={styles.preview}>{parseMessage}</Text> : null}
        </View>

        <View style={styles.manualRow}>
          <TextInput
            label="日期 (YYYY-MM-DD)"
            mode="outlined"
            value={manualDate}
            onChangeText={setManualDate}
            style={styles.manualInput}
          />
          <TextInput
            label="时间 (HH:mm)"
            mode="outlined"
            value={manualTime}
            onChangeText={setManualTime}
            style={styles.manualInput}
          />
        </View>

        <View style={styles.actions}>
          <Button onPress={onDismiss}>取消</Button>
          <Button mode="contained" onPress={handleSubmit}>
            保存修改
          </Button>
        </View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 16,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 16,
  },
  title: {
    marginBottom: 12,
  },
  input: {
    marginBottom: 12,
  },
  preview: {
    marginBottom: 8,
    color: '#666',
  },
  manualRow: {
    marginTop: 8,
    marginBottom: 8,
  },
  manualInput: {
    marginBottom: 8,
  },
  parseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
});

