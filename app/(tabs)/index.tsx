import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const screenHeight = Dimensions.get('window').height;

export default function HomeScreen() {
  const [display, setDisplay] = useState('0');
  const [firstValue, setFirstValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string>('');
  const [isResult, setIsResult] = useState(false);

  const inputDigit = (input: string) => {
    if (input === '.' && display.includes('.')) return;
    setDisplay(prev => {
      if (prev === '0' || isResult) {
        return input === '.' ? '0.' : input;
      }
      return prev + input;
    });
    if (isResult) setIsResult(false);
  };

  const handleOperator = (op: string) => {
    if (firstValue === null) {
      setFirstValue(parseFloat(display));
      setOperator(op);
      setDisplay('0');
    } else if (operator) {
      const result = compute();
      setFirstValue(result);
      setOperator(op);
      setDisplay('0');
    }
    setIsResult(false);
  };

  const compute = (): number => {
    const current = parseFloat(display);
    if (firstValue === null) return current;
    switch (operator) {
      case '+':
        return firstValue + current;
      case '-':
        return firstValue - current;
      case '*':
        return firstValue * current;
      case '/':
        return firstValue / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (firstValue === null) return;
    const result = compute();
    if (!isFinite(result)) {
      setDisplay('Error');
    } else {
      setDisplay(String(result));
    }
    setFirstValue(null);
    setOperator('');
    setIsResult(true);
  };

  const clear = () => {
    setDisplay('0');
    setFirstValue(null);
    setOperator('');
    setIsResult(false);
  };

  const renderButton = (label: string, onPress: () => void, style?: any) => (
    <TouchableOpacity 
      style={[styles.button, style]} 
      onPress={onPress}
      activeOpacity={0.7}>
      <ThemedText style={styles.buttonText}>{label}</ThemedText>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          🧮 Calcolatrice
        </ThemedText>
      </View>

      <View style={styles.displayContainer}>
        <ThemedText style={styles.display}>{display}</ThemedText>
        <View style={styles.operatorDisplay}>
          {operator && (
            <>
              <ThemedText style={styles.operatorSymbol}>{operator}</ThemedText>
              <ThemedText style={styles.firstValueDisplay}>{firstValue}</ThemedText>
            </>
          )}
        </View>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          {renderButton('7', () => inputDigit('7'))}
          {renderButton('8', () => inputDigit('8'))}
          {renderButton('9', () => inputDigit('9'))}
          {renderButton('÷', () => handleOperator('/'), styles.operatorBtn)}
        </View>
        <View style={styles.row}>
          {renderButton('4', () => inputDigit('4'))}
          {renderButton('5', () => inputDigit('5'))}
          {renderButton('6', () => inputDigit('6'))}
          {renderButton('×', () => handleOperator('*'), styles.operatorBtn)}
        </View>
        <View style={styles.row}>
          {renderButton('1', () => inputDigit('1'))}
          {renderButton('2', () => inputDigit('2'))}
          {renderButton('3', () => inputDigit('3'))}
          {renderButton('−', () => handleOperator('-'), styles.operatorBtn)}
        </View>
        <View style={styles.row}>
          {renderButton('0', () => inputDigit('0'), { flex: 2.1 })}
          {renderButton('.', () => inputDigit('.'))}
          {renderButton('+', () => handleOperator('+'), styles.operatorBtn)}
        </View>
        <View style={styles.row}>
          {renderButton('C', clear, styles.clearBtn)}
          {renderButton('=', handleEquals, styles.equalsBtn)}
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: 0,
  },
  header: {
    backgroundColor: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingTop: 40,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  displayContainer: {
    backgroundColor: '#1e293b',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 24,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 16,
    elevation: 4,
  },
  display: {
    fontSize: 64,
    textAlign: 'right',
    color: '#fff',
    fontWeight: '700',
  },
  operatorDisplay: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 12,
    gap: 12,
  },
  operatorSymbol: {
    fontSize: 20,
    color: '#60a5fa',
    fontWeight: '600',
  },
  firstValueDisplay: {
    fontSize: 16,
    color: '#94a3b8',
  },
  buttonsContainer: {
    flex: 1,
    paddingHorizontal: 12,
    paddingBottom: 16,
    justifyContent: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  button: {
    flex: 1,
    backgroundColor: '#334155',
    paddingVertical: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  operatorBtn: {
    backgroundColor: '#3b82f6',
  },
  clearBtn: {
    backgroundColor: '#ef4444',
    flex: 1.05,
  },
  equalsBtn: {
    backgroundColor: '#10b981',
    flex: 1.95,
  },
});
