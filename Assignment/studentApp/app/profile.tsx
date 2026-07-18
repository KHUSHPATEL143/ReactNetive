import React from 'react';
import { Button, SafeAreaView, StyleSheet, Text, View, Alert } from 'react-native';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.profileInfo}>
        <Text style={styles.profileItem}>Name: John Doe</Text>
        <Text style={styles.profileItem}>Course: React Native</Text>
        <Text style={styles.profileItem}>College: ABC College</Text>
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Edit Profile" onPress={() => Alert.alert('Profile Updated')} />
      </View>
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
  profileInfo: {
    marginBottom: 24,
  },
  profileItem: {
    fontSize: 16,
    marginBottom: 10,
  },
  buttonWrapper: {
    width: '100%',
  },
});
