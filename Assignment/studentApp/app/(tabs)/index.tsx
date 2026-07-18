import { Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Welcome to Student Management App</Text>
      <Text style={styles.body}>
        Use the tabs below to browse students and API data, or open the drawer to visit your profile.
      </Text>
      <View style={styles.buttonWrapper}>
        <Button title="Go to Students" onPress={() => router.push('/students')} />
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
  body: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  buttonWrapper: {
    width: '100%',
  },
});
