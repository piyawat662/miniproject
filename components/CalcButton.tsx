import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CalcButton = ({ label, onPress, color = '#333' }: any) => (
  <TouchableOpacity
    style={[styles.button, { backgroundColor: color }]}
    onPress={() => onPress(label)}
  >
    <Text style={styles.text}>{label}</Text>
  </TouchableOpacity>
);

export default CalcButton; 

const styles = StyleSheet.create({
  button: { flex: 1, margin: 8, height: 70, borderRadius: 100, justifyContent: 'center', alignItems: 'center', elevation: 3 },
  text: { fontSize: 24, fontWeight: 'bold', color: '#fff' }
});