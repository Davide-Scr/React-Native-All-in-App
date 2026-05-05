import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Task = {
  id: string;
  title: string;
  status: 'todo' | 'inprogress' | 'done';
};

const columns = [
  { id: 'todo', title: 'Da fare' },
  { id: 'inprogress', title: 'In corso' },
  { id: 'done', title: 'Fatto' },
] as const;

const nextColumn = (status: Task['status']) =>
  status === 'todo' ? 'inprogress' : status === 'inprogress' ? 'done' : 'done';
const prevColumn = (status: Task['status']) =>
  status === 'done' ? 'inprogress' : status === 'inprogress' ? 'todo' : 'todo';

type DraggingTask = {
  id: string;
  fromStatus: Task['status'];
} | null;

function TaskCard({
  task,
  onMove,
  onRemove,
  isDragging,
  onDragStart,
  onDragEnd,
}: {
  task: Task;
  onMove: (id: string, direction: 'next' | 'prev') => void;
  onRemove: (id: string) => void;
  isDragging: boolean;
  onDragStart: (task: Task) => void;
  onDragEnd: () => void;
}) {
  const scale = useSharedValue(1);

  const pan = Gesture.Pan()
    .onStart(() => {
      onDragStart(task);
      scale.value = withSpring(1.05);
    })
    .onEnd(() => {
      scale.value = withSpring(1);
      onDragEnd();
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, animatedStyle, isDragging && styles.cardDragging]}>
        <ThemedText style={styles.cardText}>{task.title}</ThemedText>
        <View style={styles.cardActions}>
          <TouchableOpacity
            disabled={task.status === 'todo'}
            style={[styles.smallButton, task.status === 'todo' && styles.disabledButton]}
            onPress={() => onMove(task.id, 'prev')}>
            <ThemedText style={styles.smallButtonText}>←</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, styles.deleteButton]}
            onPress={() => onRemove(task.id)}>
            <ThemedText style={styles.smallButtonText}>✕</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={task.status === 'done'}
            style={[styles.smallButton, task.status === 'done' && styles.disabledButton]}
            onPress={() => onMove(task.id, 'next')}>
            <ThemedText style={styles.smallButtonText}>→</ThemedText>
          </TouchableOpacity>
        </View>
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
  const [draggingTask, setDraggingTask] = useState<DraggingTask>(null);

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

  const handleDragStart = (task: Task) => {
    setDraggingTask({ id: task.id, fromStatus: task.status });
  };

  const handleDragEnd = () => {
    setDraggingTask(null);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>
        Board Trello-style
      </ThemedText>
      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Nuova attività"
          style={styles.input}
          placeholderTextColor="#9ca3af"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <ThemedText style={styles.addButtonText}>Aggiungi</ThemedText>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.columns}>
        {columns.map(column => (
          <View key={column.id} style={styles.column}>
            <ThemedText type="subtitle" style={styles.columnTitle}>
              {column.title}
            </ThemedText>
            {tasks.filter(task => task.status === column.id).map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onMove={moveTask}
                onRemove={removeTask}
                isDragging={draggingTask?.id === task.id}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9fafb',
  },
  header: {
    marginBottom: 16,
    textAlign: 'center',
    color: '#1f2937',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    color: '#1f2937',
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  columns: {
    flexGrow: 0,
  },
  column: {
    width: 260,
    marginRight: 14,
    padding: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 14,
  },
  columnTitle: {
    marginBottom: 12,
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 2,
  },
  cardDragging: {
    shadowOpacity: 0.25,
    elevation: 8,
  },
  cardText: {
    marginBottom: 12,
    fontSize: 15,
    color: '#1f2937',
    fontWeight: '500',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: '#ef4444',
  },
  disabledButton: {
    opacity: 0.4,
  },
});
