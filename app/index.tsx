import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import  CalcButton  from '@/components/CalcButton';

export default function CalculatorScreen() {
  const [display, setDisplay] = useState('0');

  const saveToHistory = async (result: string) => {
    try {
      const data = await AsyncStorage.getItem('@calc_history');
      const history = data ? JSON.parse(data) : [];
      const newItem = {
        id: Date.now().toString(),
        value: result,
        date: new Date().toLocaleString(),
        image: `https://picsum.photos/seed/${Date.now()}/200`
      };
      await AsyncStorage.setItem('@calc_history', JSON.stringify([newItem, ...history]));
      Alert.alert("สำเร็จ", "บันทึกผลลัพธ์แล้ว");
    } catch (e) { console.error(e); }
  };

  const handlePress = (val: string) => {
    if (val === '=') {
      try {
        const result = eval(display).toString();
        setDisplay(result);
        saveToHistory(result);
      } catch { setDisplay('Error'); }
    } else if (val === 'C') {
      setDisplay('0');
    } else {
      setDisplay(display === '0' ? val : display + val);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      <View style={{ padding: 10 }}>
        <View style={styles.row}>
          {['7', '8', '9', '/'].map(n => <CalcButton key={n} label={n} onPress={handlePress} />)}
        </View>
        <View style={styles.row}>
          {['4', '5', '6', '*'].map(n => <CalcButton key={n} label={n} onPress={handlePress} />)}
        </View>
        <View style={styles.row}>
          {['1', '2', '3', '-'].map(n => <CalcButton key={n} label={n} onPress={handlePress} />)}
        </View>
        <View style={styles.row}>
          {['C', '0', '=', '+'].map(n => (
            <CalcButton key={n} label={n} onPress={handlePress} 
              color={n === '=' ? '#27AE60' : (n === 'C' ? '#E74C3C' : '#5D6D7E')} />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9F9' },
  displayContainer: { flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 25 },
  displayText: { fontSize: 70, fontWeight: '300', color: '#2C3E50' },
  row: { flexDirection: 'row' }
});