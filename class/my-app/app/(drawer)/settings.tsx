import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const App = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Apple</Text>
        <Text style={styles.price}>$80.00</Text>
        <Text style={styles.description}>
          a red fruit to eat.                           
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Banana</Text>
        <Text style={styles.price}>$60.00</Text>
        <Text style={styles.description}>
          a yellow tropical fruit.                           
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3f5151',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#60ccc6',
    padding: 20,
    marginBottom: 20,
    borderRadius: 15,
    shadowColor: '#e81111d1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,           // For Android shadow
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 18,
    color: '#ff00d0',
    marginVertical: 8,
  },
  description: {
    fontSize: 16,
    color: '#c3e712',
  },
  
//   spacing between 2 cards
});

export default App;
