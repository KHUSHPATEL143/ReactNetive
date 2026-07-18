import React, { useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const students = [
  { id: '1', name: 'Alice Johnson' },
  { id: '2', name: 'Brian Smith' },
  { id: '3', name: 'Chloe Patel' },
  { id: '4', name: 'Daniel Lee' },
  { id: '5', name: 'Emma Davis' },
];

export default function StudentsScreen() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Students</Text>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.studentRow}>
            <Text style={styles.studentName}>{item.name}</Text>
            <Pressable style={styles.selectButton} onPress={() => setSelectedStudent(item.name)}>
              <Text style={styles.selectButtonText}>Select</Text>
            </Pressable>
          </View>
        )}
      />
      {selectedStudent ? <Text style={styles.selectedText}>Selected student: {selectedStudent}</Text> : null}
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
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F4F4F8',
    marginBottom: 12,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
  },
  selectButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  selectButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  selectedText: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: '600',
  },
});
