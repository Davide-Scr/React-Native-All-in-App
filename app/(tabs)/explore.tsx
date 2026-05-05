import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CalculatorScreen() {
  const [display, setDisplay] = useState('0');
  const [firstValue, setFirstValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string>('');

  const inputDigit = (digit: string) => {
    setDisplay(prev => (prev === '0' ? digit : prev + digit));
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
      
        return current !== 0 ? firstValue / current : "Errore: divisione per zero" as unknown as number;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    const result = compute();
    setDisplay(String(result));
    setFirstValue(null);
    setOperator('');
  };

  const clear = () => {
    setDisplay('0');
    setFirstValue(null);
    setOperator('');
  };

  const renderButton = (label: string, onPress: () => void, style?: any) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <ThemedText style={styles.buttonText}>{label}</ThemedText>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.display}>{display}</ThemedText>
      <View style={styles.row}>
        {renderButton('7', () => inputDigit('7'))}
        {renderButton('8', () => inputDigit('8'))}
        {renderButton('9', () => inputDigit('9'))}
        {renderButton('/', () => handleOperator('/'), styles.operator)}
      </View>
      <View style={styles.row}>
        {renderButton('4', () => inputDigit('4'))}
        {renderButton('5', () => inputDigit('5'))}
        {renderButton('6', () => inputDigit('6'))}
        {renderButton('*', () => handleOperator('*'), styles.operator)}
      </View>
      <View style={styles.row}>
        {renderButton('1', () => inputDigit('1'))}
        {renderButton('2', () => inputDigit('2'))}
        {renderButton('3', () => inputDigit('3'))}
        {renderButton('-', () => handleOperator('-'), styles.operator)}
      </View>
      <View style={styles.row}>
        {renderButton('0', () => inputDigit('0'), { flex: 2 })}
        {renderButton('C', clear)}
        {renderButton('+', () => handleOperator('+'), styles.operator)}
      </View>
      <View style={styles.row}>
        {renderButton('=', handleEquals, [styles.operator, { flex: 1 }])}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  },
  display: {
    fontSize: 56,
    textAlign: 'right',
    marginBottom: 59,
    padding: 20,
    backgroundColor: '#2563eb',
    color: '#fff',
    borderRadius: 12,
    elevation: 4,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    margin: 4,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    elevation: 2,
  },
  operator: {
    backgroundColor: '#f59e0b',
  },
  buttonText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1f2937',
  },
});
