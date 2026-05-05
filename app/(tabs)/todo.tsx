import React, { useState, useRef } from 'react';
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View, Dimensions, findNodeHandle } from 'react-native';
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

const COLUMN_WIDTH = 300;
const COLUMN_MARGIN = 8;
const nextColumn = (status: Task['status']) =>
  status === 'todo' ? 'inprogress' : status === 'inprogress' ? 'done' : 'done';
const prevColumn = (status: Task['status']) =>
  status === 'done' ? 'inprogress' : status === 'inprogress' ? 'todo' : 'todo';

type DraggingTask = {
  id: string;
  fromStatus: Task['status'];
} | null;

interface TaskCardProps {
  task: Task;
  onStatusChange: (id: string, newStatus: Task['status']) => void;
  onRemove: (id: string) => void;
  isDragging: boolean;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
}

function TaskCard({
  task,
  onStatusChange,
  onRemove,
  isDragging,
  onDragStart,
  onDragEnd,
}: TaskCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const zIndex = useSharedValue(0);

  const pan = Gesture.Pan()
    .onStart(() => {
      onDragStart(task.id);
      zIndex.value = 1000;
    })
    .onUpdate(event => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(event => {
      const screenWidth = Dimensions.get('window').width;
      
      // Calcola in quale colonna dovrebbe finire basato sulla posizione X
      // Usa uno scroll offset stimato (approssimativo, ma funziona)
      const threshold = screenWidth / 3;
      let newStatus = task.status;

      if (event.translationX < -threshold && task.status !== 'done') {
        newStatus = 'inprogress';
        if (event.translationX < -threshold * 2 && task.status === 'todo') {
          newStatus = 'done';
        }
      } else if (event.translationX > threshold && task.status !== 'todo') {
        newStatus = 'inprogress';
        if (event.translationX > threshold * 2 && task.status === 'done') {
          newStatus = 'todo';
        }
      }

      if (newStatus !== task.status) {
        runOnJS(onStatusChange)(task.id, newStatus);
      }

      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
      zIndex.value = 0;
      onDragEnd();
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    zIndex: zIndex.value,
    elevation: zIndex.value,
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, animatedStyle, isDragging && styles.cardDragging]}>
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
        <View style={styles.dragHint}>
          <ThemedText style={styles.dragHintText}>🖐️ Trascina per spostare</ThemedText>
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
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const addTask = () => {
    const title = input.trim();
    if (!title) return;
    setTasks(prev => [
      ...prev,
      { id: String(Date.now()), title, status: 'todo' },
    ]);
    setInput('');
  };

  const handleStatusChange = (id: string, newStatus: Task['status']) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const moveTask = (id: string, direction: 'next' | 'prev') => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id !== id) return task;
        const nextStatus = direction === 'next' ? nextColumn(task.status) : prevColumn(task.status);
        return { ...task, status: nextStatus };
      })
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          📊 Board
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Gestisci le tue attività trascinandole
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

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.columnsContainer}
        scrollEventThrottle={16}>
        {columns.map(column => (
          <View key={column.id} style={styles.column}>
            <View style={styles.columnHeader}>
              <ThemedText style={styles.columnIcon}>{column.icon}</ThemedText>
              <View style={styles.columnTitleContainer}>
                <ThemedText style={styles.columnTitle}>{column.title}</ThemedText>
                <View style={styles.columnBadge}>
                  <ThemedText style={styles.columnBadgeText}>
                    {tasks.filter(t => t.status === column.id).length}
                  </ThemedText>
                </View>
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
                    onStatusChange={handleStatusChange}
                    onRemove={removeTask}
                    isDragging={draggingId === task.id}
                    onDragStart={setDraggingId}
                    onDragEnd={() => setDraggingId(null)}
                  />
                ))
              )}
            </View>

            {/* Pulsanti per spostamento manuale */}
            <View style={styles.columnActions}>
              {column.id !== 'todo' && (
                <TouchableOpacity
                  style={styles.moveButton}
                  onPress={() => {
                    const tasksInColumn = tasks.filter(t => t.status === column.id);
                    if (tasksInColumn.length > 0) {
                      moveTask(tasksInColumn[0].id, 'prev');
                    }
                  }}>
                  <ThemedText style={styles.moveButtonText}>←</ThemedText>
                </TouchableOpacity>
              )}
              {column.id !== 'done' && (
                <TouchableOpacity
                  style={styles.moveButton}
                  onPress={() => {
                    const tasksInColumn = tasks.filter(t => t.status === column.id);
                    if (tasksInColumn.length > 0) {
                      moveTask(tasksInColumn[0].id, 'next');
                    }
                  }}>
                  <ThemedText style={styles.moveButtonText}>→</ThemedText>
                </TouchableOpacity>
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
    flex: 1,
    paddingHorizontal: 12,
  },
  column: {
    width: COLUMN_WIDTH,
    marginHorizontal: COLUMN_MARGIN,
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
  columnTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  columnTitle: {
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
    paddingBottom: 8,
    flex: 1,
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
  cardDragging: {
    elevation: 8,
    shadowColor: '#2563eb',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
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
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  deleteBtnText: {
    color: '#dc2626',
    fontWeight: '700',
    fontSize: 14,
  },
  dragHint: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  dragHintText: {
    fontSize: 11,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
  emptyText: {
    textAlign: 'center',
    color: '#d1d5db',
    fontSize: 13,
    paddingVertical: 20,
  },
  columnActions: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingBottom: 8,
    gap: 8,
  },
  moveButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moveButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
