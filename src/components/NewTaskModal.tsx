import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Modal, Portal, Text, TextInput } from 'react-native-paper';
import dayjs from 'dayjs';
import { useAppContext } from '../context/AppContext';
import { timeParser } from '../utils/timeParser';

interface Props {
  visible: boolean;
  onDismiss: () => void;
  initialDate?: string; // YYYY-MM-DD
}

export function NewTaskModal({ visible, onDismiss, initialDate }: Props) {
  const { addTask, sources } = useAppContext();
  const [source, setSource] = useState('');
  const [content, setContent] = useState('');
  const [manualDate, setManualDate] = useState(initialDate ?? dayjs().format('YYYY-MM-DD'));
  const [manualTime, setManualTime] = useState('23:59');
  const [parseMessage, setParseMessage] = useState<string | null>(null);

  const handleChangeContent = (text: string) => {
    setContent(text);
    // 仅记录内容变化，不自动解析，避免覆盖手动时间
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
    if (!source.trim() || !content.trim()) {
      return;
    }
    const dt = dayjs(`${manualDate}T${manualTime}`);
    addTask({
      source: source.trim(),
      content: content.trim(),
      deadline: (dt.isValid() ? dt : dayjs()).toISOString(),
      isCompleted: false,
    });
    setSource('');
    setContent('');
    setManualDate(initialDate ?? dayjs().format('YYYY-MM-DD'));
    setManualTime('23:59');
    setShowManualPicker(false);
    onDismiss();
  };

  const suggestedSources = sources.map((s) => s.name).join(' / ');

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={styles.modal}>
        <Text variant="titleMedium" style={styles.title}>
          新建待办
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
            一键创建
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

