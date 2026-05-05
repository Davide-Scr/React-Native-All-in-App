import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  FlatList,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const { width: screenWidth } = Dimensions.get('window');
const COLUMN_WIDTH = (screenWidth - 40 - 32) / 3; // 40 = padding orizzontale totale, 32 = margini tra colonne

interface Card {
  id: string;
  title: string;
}

interface Column {
  id: string;
  title: string;
  icon: string;
  cards: Card[];
}

const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'Da fare',
    icon: '📋',
    cards: [],
  },
  {
    id: 'inprogress',
    title: 'In corso',
    icon: '⚙️',
    cards: [],
  },
  {
    id: 'done',
    title: 'Completato',
    icon: '✅',
    cards: [],
  },
];

const STORAGE_KEY = '@todo_board_data';

interface CardItemProps {
  card: Card;
  columnId: string;
  onDelete: (cardId: string, columnId: string) => void;
  onMoveLeft: (cardId: string, columnId: string) => void;
  onMoveRight: (cardId: string, columnId: string) => void;
  canMoveLeft: boolean;
  canMoveRight: boolean;
}

function CardItem({
  card,
  columnId,
  onDelete,
  onMoveLeft,
  onMoveRight,
  canMoveLeft,
  canMoveRight,
}: CardItemProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <ThemedText style={styles.cardTitle} numberOfLines={2}>
          {card.title}
        </ThemedText>
        <View style={styles.cardActions}>
          {canMoveLeft && (
            <TouchableOpacity
              style={[styles.actionButton, styles.moveButton]}
              onPress={() => onMoveLeft(card.id, columnId)}
            >
              <ThemedText style={styles.actionButtonText}>←</ThemedText>
            </TouchableOpacity>
          )}
          {canMoveRight && (
            <TouchableOpacity
              style={[styles.actionButton, styles.moveButton]}
              onPress={() => onMoveRight(card.id, columnId)}
            >
              <ThemedText style={styles.actionButtonText}>→</ThemedText>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => onDelete(card.id, columnId)}
          >
            <ThemedText style={styles.actionButtonText}>×</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

interface ColumnItemProps {
  column: Column;
  onAddCard: (columnId: string, title: string) => void;
  onDeleteCard: (cardId: string, columnId: string) => void;
  onMoveCardLeft: (cardId: string, columnId: string) => void;
  onMoveCardRight: (cardId: string, columnId: string) => void;
  canMoveLeft: boolean;
  canMoveRight: boolean;
}

function ColumnItem({
  column,
  onAddCard,
  onDeleteCard,
  onMoveCardLeft,
  onMoveCardRight,
  canMoveLeft,
  canMoveRight,
}: ColumnItemProps) {
  const [newCardTitle, setNewCardTitle] = useState('');

  const handleAddCard = useCallback(() => {
    if (newCardTitle.trim()) {
      onAddCard(column.id, newCardTitle.trim());
      setNewCardTitle('');
    }
  }, [newCardTitle, column.id, onAddCard]);

  const renderCard = useCallback(
    ({ item }: { item: Card }) => (
      <CardItem
        card={item}
        columnId={column.id}
        onDelete={onDeleteCard}
        onMoveLeft={onMoveCardLeft}
        onMoveRight={onMoveCardRight}
        canMoveLeft={canMoveLeft}
        canMoveRight={canMoveRight}
      />
    ),
    [column.id, onDeleteCard, onMoveCardLeft, onMoveCardRight, canMoveLeft, canMoveRight]
  );

  return (
    <View style={styles.column}>
      <View style={styles.columnHeader}>
        <ThemedText style={styles.columnIcon}>{column.icon}</ThemedText>
        <ThemedText style={styles.columnTitle}>{column.title}</ThemedText>
        <ThemedText style={styles.columnCount}>({column.cards.length})</ThemedText>
      </View>

      <FlatList
        data={column.cards}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        style={styles.cardsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ThemedText style={styles.emptyStateText}>Nessuna attività</ThemedText>
          </View>
        }
      />

      <View style={styles.addCardSection}>
        <TextInput
          style={styles.cardInput}
          placeholder="Nuova attività..."
          placeholderTextColor="#64748b"
          value={newCardTitle}
          onChangeText={setNewCardTitle}
          onSubmitEditing={handleAddCard}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.addButton, !newCardTitle.trim() && styles.addButtonDisabled]}
          onPress={handleAddCard}
          disabled={!newCardTitle.trim()}
        >
          <ThemedText style={styles.addButtonText}>+</ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function TodoScreen() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [isLoading, setIsLoading] = useState(true);

  // Carica dati da AsyncStorage
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setColumns(parsedData);
        }
      } catch (error) {
        console.error('Errore nel caricamento dei dati:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Salva dati su AsyncStorage
  const saveData = useCallback(async (newColumns: Column[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newColumns));
    } catch (error) {
      console.error('Errore nel salvataggio dei dati:', error);
      Alert.alert('Errore', 'Impossibile salvare i dati');
    }
  }, []);

  // Aggiorna colonne e salva
  const updateColumns = useCallback(
    (updater: (prevColumns: Column[]) => Column[]) => {
      setColumns((prevColumns) => {
        const newColumns = updater(prevColumns);
        saveData(newColumns);
        return newColumns;
      });
    },
    [saveData]
  );

  // Aggiungi una nuova card a una colonna
  const handleAddCard = useCallback(
    (columnId: string, title: string) => {
      const newCard: Card = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        title,
      };

      updateColumns((prevColumns) =>
        prevColumns.map((column) =>
          column.id === columnId
            ? { ...column, cards: [...column.cards, newCard] }
            : column
        )
      );
    },
    [updateColumns]
  );

  // Elimina una card
  const handleDeleteCard = useCallback(
    (cardId: string, columnId: string) => {
      Alert.alert(
        'Conferma eliminazione',
        'Sei sicuro di voler eliminare questa attività?',
        [
          { text: 'Annulla', style: 'cancel' },
          {
            text: 'Elimina',
            style: 'destructive',
            onPress: () => {
              updateColumns((prevColumns) =>
                prevColumns.map((column) =>
                  column.id === columnId
                    ? { ...column, cards: column.cards.filter((card) => card.id !== cardId) }
                    : column
                )
              );
            },
          },
        ]
      );
    },
    [updateColumns]
  );

  // Sposta card a sinistra
  const handleMoveCardLeft = useCallback(
    (cardId: string, columnId: string) => {
      updateColumns((prevColumns) => {
        const currentColumnIndex = prevColumns.findIndex((col) => col.id === columnId);
        if (currentColumnIndex <= 0) return prevColumns;

        const targetColumnIndex = currentColumnIndex - 1;
        const currentColumn = prevColumns[currentColumnIndex];
        const targetColumn = prevColumns[targetColumnIndex];

        const cardToMove = currentColumn.cards.find((card) => card.id === cardId);
        if (!cardToMove) return prevColumns;

        const newColumns = [...prevColumns];
        newColumns[currentColumnIndex] = {
          ...currentColumn,
          cards: currentColumn.cards.filter((card) => card.id !== cardId),
        };
        newColumns[targetColumnIndex] = {
          ...targetColumn,
          cards: [...targetColumn.cards, cardToMove],
        };

        return newColumns;
      });
    },
    [updateColumns]
  );

  // Sposta card a destra
  const handleMoveCardRight = useCallback(
    (cardId: string, columnId: string) => {
      updateColumns((prevColumns) => {
        const currentColumnIndex = prevColumns.findIndex((col) => col.id === columnId);
        if (currentColumnIndex >= prevColumns.length - 1) return prevColumns;

        const targetColumnIndex = currentColumnIndex + 1;
        const currentColumn = prevColumns[currentColumnIndex];
        const targetColumn = prevColumns[targetColumnIndex];

        const cardToMove = currentColumn.cards.find((card) => card.id === cardId);
        if (!cardToMove) return prevColumns;

        const newColumns = [...prevColumns];
        newColumns[currentColumnIndex] = {
          ...currentColumn,
          cards: currentColumn.cards.filter((card) => card.id !== cardId),
        };
        newColumns[targetColumnIndex] = {
          ...targetColumn,
          cards: [...targetColumn.cards, cardToMove],
        };

        return newColumns;
      });
    },
    [updateColumns]
  );

  const renderColumn = useCallback(
    ({ item, index }: { item: Column; index: number }) => (
      <ColumnItem
        column={item}
        onAddCard={handleAddCard}
        onDeleteCard={handleDeleteCard}
        onMoveCardLeft={handleMoveCardLeft}
        onMoveCardRight={handleMoveCardRight}
        canMoveLeft={index > 0}
        canMoveRight={index < columns.length - 1}
      />
    ),
    [handleAddCard, handleDeleteCard, handleMoveCardLeft, handleMoveCardRight, columns.length]
  );

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ThemedText style={styles.loadingText}>Caricamento...</ThemedText>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <ThemedText style={styles.headerTitle}>To-Do App</ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            Gestisci le tue attività in modo organizzato
          </ThemedText>
        </View>

        <FlatList
          data={columns}
          keyExtractor={(item) => item.id}
          renderItem={renderColumn}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.columnsContainer}
          pagingEnabled={false}
          decelerationRate="fast"
          snapToInterval={COLUMN_WIDTH + 16}
          snapToAlignment="start"
        />
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#64748b',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#2563eb',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#bfdbfe',
    textAlign: 'center',
  },
  columnsContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  column: {
    width: COLUMN_WIDTH,
    marginRight: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  columnHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  columnIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  columnTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    flex: 1,
  },
  columnCount: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },
  cardsList: {
    maxHeight: 400,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#2563eb',
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 14,
    color: '#1e293b',
    fontWeight: '500',
    marginBottom: 8,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  actionButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moveButton: {
    backgroundColor: '#e0f2fe',
  },
  deleteButton: {
    backgroundColor: '#fee2e2',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
  addCardSection: {
    flexDirection: 'row',
    gap: 8,
  },
  cardInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  addButton: {
    width: 44,
    height: 44,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
});
