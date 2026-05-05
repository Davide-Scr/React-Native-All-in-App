import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Task = {
  id: string;
  title: string;
  status: 'todo' | 'inprogress' | 'done';
};

const columns = [
  { id: 'todo', title: 'Da fare', icon: '📋' },
  { id: 'inprogress', title: 'In corso', icon: '⚙️' },
  { id: 'done', title: 'Fatto', icon: '✅' },
] as const;

const nextColumn = (status: Task['status']) =>
  status === 'todo' ? 'inprogress' : status === 'inprogress' ? 'done' : 'done';
const prevColumn = (status: Task['status']) =>
  status === 'done' ? 'inprogress' : status === 'inprogress' ? 'todo' : 'todo';

function TaskCard({
  task,
  onMove,
  onRemove,
}: {
  task: Task;
  onMove: (id: string, direction: 'next' | 'prev') => void;
  onRemove: (id: string) => void;
}) {
  const translateX = useSharedValue(0);

  const pan = Gesture.Pan()
    .onUpdate(event => {
      translateX.value = event.translationX * 0.2;
    })
    .onEnd(event => {
      if (Math.abs(event.velocityX) > 800) {
        if (event.velocityX > 0 && task.status !== 'todo') {
          runOnJS(onMove)(task.id, 'prev');
          translateX.value = withSpring(40);
        } else if (event.velocityX < 0 && task.status !== 'done') {
          runOnJS(onMove)(task.id, 'next');
          translateX.value = withSpring(-40);
        } else {
          translateX.value = withSpring(0);
        }
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <View style={styles.cardContent}>
          <View style={styles.cardTextContainer}>
            <ThemedText style={styles.cardText}>{task.title}</ThemedText>
          </View>
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => onRemove(task.id)}>
            <ThemedText style={styles.deleteBtnText}>✕</ThemedText>
          </TouchableOpacity>
        </View>
        <ThemedText style={styles.cardHint}>
          {task.status === 'todo' ? '👉 Trascina a destra' : task.status === 'inprogress' ? '👈 Sinistra / Destra 👉' : '👈 Trascina a sinistra'}
        </ThemedText>
      </Animated.View>
    </GestureDetector>
  );
}

export default function TodoScreen() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Scrivi il progetto', status: 'todo' },
    { id: '2', title: 'Revisiona la struttura', status: 'inprogress' },
    { id: '3', title: 'Consegna la versione finale', status: 'done' },
  ]);
  const [input, setInput] = useState('');

  const addTask = () => {
    const title = input.trim();
    if (!title) return;
    setTasks(prev => [
      ...prev,
      { id: String(Date.now()), title, status: 'todo' },
    ]);
    setInput('');
  };

  const moveTask = (id: string, direction: 'next' | 'prev') => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id !== id) return task;
        const nextStatus = direction === 'next' ? nextColumn(task.status) : prevColumn(task.status);
        return { ...task, status: nextStatus };
      }),
    );
  };

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          📊 Board
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Gestisci le tue attività
        </ThemedText>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Nuova attività..."
          style={styles.input}
          placeholderTextColor="#9ca3af"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <ThemedText style={styles.addButtonText}>+</ThemedText>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.columnsContainer}>
        {columns.map(column => (
          <View key={column.id} style={styles.column}>
            <View style={styles.columnHeader}>
              <ThemedText style={styles.columnIcon}>{column.icon}</ThemedText>
              <ThemedText type="subtitle" style={styles.columnTitle}>
                {column.title}
              </ThemedText>
              <View style={styles.columnBadge}>
                <ThemedText style={styles.columnBadgeText}>
                  {tasks.filter(t => t.status === column.id).length}
                </ThemedText>
              </View>
            </View>
            <View style={styles.cardsList}>
              {tasks.filter(task => task.status === column.id).length === 0 ? (
                <ThemedText style={styles.emptyText}>Nessuna attività</ThemedText>
              ) : (
                tasks.filter(task => task.status === column.id).map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onMove={moveTask}
                    onRemove={removeTask}
                  />
                ))
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: '#bfdbfe',
    fontSize: 14,
    marginTop: 4,
  },
  inputRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginRight: 8,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    color: '#1f2937',
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 28,
  },
  columnsContainer: {
    paddingHorizontal: 12,
  },
  column: {
    width: 300,
    marginHorizontal: 4,
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    paddingVertical: 12,
    elevation: 2,
  },
  columnHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#e5e7eb',
  },
  columnIcon: {
    fontSize: 28,
    marginRight: 8,
  },
  columnTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  columnBadge: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  columnBadgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  cardsList: {
    paddingHorizontal: 8,
    paddingTop: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTextContainer: {
    flex: 1,
  },
  cardText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  deleteBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  deleteBtnText: {
    color: '#dc2626',
    fontWeight: '700',
    fontSize: 16,
  },
  cardHint: {
    fontSize: 11,
    color: '#9ca3af',
    marginTop: 8,
    fontStyle: 'italic',
  },
  emptyText: {
    textAlign: 'center',
    color: '#d1d5db',
    fontSize: 13,
    paddingVertical: 20,
  },
});
