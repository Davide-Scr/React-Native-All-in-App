import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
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
              <View key={task.id} style={styles.card}>
                <ThemedText style={styles.cardText}>{task.title}</ThemedText>
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    disabled={column.id === 'todo'}
                    style={[styles.smallButton, column.id === 'todo' && styles.disabledButton]}
                    onPress={() => moveTask(task.id, 'prev')}>
                    <ThemedText style={styles.smallButtonText}>←</ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.smallButton, styles.deleteButton]}
                    onPress={() => removeTask(task.id)}>
                    <ThemedText style={styles.smallButtonText}>✕</ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    disabled={column.id === 'done'}
                    style={[styles.smallButton, column.id === 'done' && styles.disabledButton]}
                    onPress={() => moveTask(task.id, 'next')}>
                    <ThemedText style={styles.smallButtonText}>→</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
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
    backgroundColor: '#f3f4f6',
  },
  header: {
    marginBottom: 16,
    textAlign: 'center',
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
    color: '#111827',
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
  cardText: {
    marginBottom: 12,
    fontSize: 15,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#1f2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
  },
  disabledButton: {
    opacity: 0.4,
  },
});