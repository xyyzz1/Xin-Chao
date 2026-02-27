import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Chip, Text, TextInput, Card } from 'react-native-paper';
import dayjs from 'dayjs';
import { useAppContext } from '../context/AppContext';

export default function CollectionsScreen() {
  const { tasks, sources } = useAppContext();
  const [search, setSearch] = useState('');
  const [visibleSources, setVisibleSources] = useState<string[]>(sources.map((s) => s.name));

  const toggleSource = (name: string) => {
    setVisibleSources((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );
  };

  const { displayedBySource, others } = useMemo(() => {
    const filtered = tasks.filter((t) =>
      t.content.toLowerCase().includes(search.toLowerCase()),
    );
    const displayedBySourceInner: Record<string, typeof filtered> = {};
    const othersInner: typeof filtered = [];

    filtered.forEach((task) => {
      if (visibleSources.includes(task.source)) {
        if (!displayedBySourceInner[task.source]) {
          displayedBySourceInner[task.source] = [];
        }
        displayedBySourceInner[task.source].push(task);
      } else {
        othersInner.push(task);
      }
    });

    return { displayedBySource: displayedBySourceInner, others: othersInner };
  }, [tasks, search, visibleSources]);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="🔍 搜索待办事项..."
        value={search}
        onChangeText={setSearch}
        mode="outlined"
        style={styles.search}
      />
      <Text style={styles.label}>选择看板展示:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
        {sources.map((source) => (
          <Chip
            key={source.name}
            selected={visibleSources.includes(source.name)}
            onPress={() => toggleSource(source.name)}
            style={styles.chip}
          >
            {source.name}
          </Chip>
        ))}
      </ScrollView>

      <ScrollView>
        {sources
          .filter((s) => visibleSources.includes(s.name))
          .map((source) => {
            const list = displayedBySource[source.name] || [];
            if (!list.length) return null;
            return (
              <Card key={source.name} style={[styles.card, { borderColor: source.color }]}>
                <Card.Title title={source.name} />
                <Card.Content>
                  {list
                    .slice()
                    .sort((a, b) => dayjs(a.deadline).valueOf() - dayjs(b.deadline).valueOf())
                    .map((task) => (
                      <View key={task.id} style={styles.item}>
                        <Text>
                          ● {dayjs(task.deadline).format('MM-DD HH:mm')} {task.content}
                        </Text>
                      </View>
                    ))}
                </Card.Content>
              </Card>
            );
          })}

        {others.length > 0 && (
          <Card style={[styles.card, styles.otherCard]}>
            <Card.Title title="其他" />
            <Card.Content>
              {others
                .slice()
                .sort((a, b) => dayjs(a.deadline).valueOf() - dayjs(b.deadline).valueOf())
                .map((task) => (
                  <View key={task.id} style={styles.item}>
                    <Text>
                      ● {dayjs(task.deadline).format('MM-DD HH:mm')} {task.content} ({task.source})
                    </Text>
                  </View>
                ))}
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  search: {
    marginBottom: 8,
  },
  label: {
    marginTop: 8,
    marginBottom: 8,
  },
  chipsRow: {
    marginBottom: 12,
  },
  chip: {
    marginRight: 8,
  },
  card: {
    marginBottom: 12,
    borderWidth: 1,
    borderRadius: 12,
  },
  otherCard: {
    borderColor: '#9E9E9E',
  },
  item: {
    marginBottom: 8,
  },
});


