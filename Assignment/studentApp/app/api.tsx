import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, View, Alert } from 'react-native';

type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export default function ApiScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch(() => Alert.alert('Unable to load API data.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>API Data</Text>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.apiRow}>
              <Text style={styles.apiName}>{item.name}</Text>
              <Text style={styles.apiLabel}>Email: {item.email}</Text>
              <Text style={styles.apiLabel}>Phone: {item.phone}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  listContainer: {
    paddingBottom: 16,
  },
  apiRow: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F4F4F8',
    marginBottom: 12,
  },
  apiName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  apiLabel: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 2,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
});
