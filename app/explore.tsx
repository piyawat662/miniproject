import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    const data = await AsyncStorage.getItem('@calc_history');
    if (data) setHistory(JSON.parse(data));
  };

  const deleteOne = async (id: string) => {
    const updated = history.filter((item: any) => item.id !== id);
    setHistory(updated);
    await AsyncStorage.setItem('@calc_history', JSON.stringify(updated));
  };

  useEffect(() => { loadHistory(); }, [history]);

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.valText}>{item.value}</Text>
              <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <TouchableOpacity onPress={() => deleteOne(item.id)}>
              <Ionicons name="trash-outline" size={24} color="#E74C3C" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 15 },
  card: { flexDirection: 'row', padding: 15, marginBottom: 10, backgroundColor: '#FDFEFE', borderRadius: 12, alignItems: 'center', elevation: 1 },
  img: { width: 50, height: 50, borderRadius: 8 },
  valText: { fontSize: 24, fontWeight: 'bold' },
  dateText: { fontSize: 12, color: '#95A5A6' }
});