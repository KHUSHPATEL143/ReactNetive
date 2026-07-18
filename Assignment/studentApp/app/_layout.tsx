import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

const students = [
  { id: '1', name: 'Alice Johnson' },
  { id: '2', name: 'Brian Smith' },
  { id: '3', name: 'Chloe Patel' },
  { id: '4', name: 'Daniel Lee' },
  { id: '5', name: 'Emma Davis' },
];

function ScreenContainer({ children }: { children: React.ReactNode }) {
  return <SafeAreaView style={styles.container}>{children}</SafeAreaView>;
}

function HomeScreen({ navigation }: { navigation: any }) {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Welcome to Student Management App</Text>
      <Text style={styles.body}>
        Use the bottom tabs to view students and fetch API data. Open the drawer to go to your
        profile or jump directly to any section.
      </Text>
      <View style={styles.buttonWrapper}>
        <Button title="Go to Students" onPress={() => navigation.navigate('Students')} />
      </View>
    </ScreenContainer>
  );
}

function StudentsScreen() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  return (
    <ScreenContainer>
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
      {selectedStudent ? (
        <Text style={styles.selectedText}>Selected student: {selectedStudent}</Text>
      ) : null}
    </ScreenContainer>
  );
}

function ApiScreen() {
  const [users, setUsers] = useState<{ id: string; name: string; email: string; phone: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch(() => Alert.alert('Unable to load API data.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ScreenContainer>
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
    </ScreenContainer>
  );
}

function ProfileScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.profileInfo}>
        <Text style={styles.profileItem}>Name: John Doe</Text>
        <Text style={styles.profileItem}>Course: React Native</Text>
        <Text style={styles.profileItem}>College: ABC College</Text>
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Edit Profile" onPress={() => Alert.alert('Profile Updated')} />
      </View>
    </ScreenContainer>
  );
}

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigator({ initialRouteName }: { initialRouteName: 'Home' | 'Students' | 'API' }) {
  return (
    <Tab.Navigator
      initialRouteName={initialRouteName}
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === 'Home' ? 'home' : route.name === 'Students' ? 'school' : 'cloud';
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Students" component={StudentsScreen} />
      <Tab.Screen name="API" component={ApiScreen} options={{ title: 'API' }} />
    </Tab.Navigator>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Drawer.Navigator>
        <Drawer.Screen name="Home" options={{ title: 'Home' }}>
          {() => <TabNavigator initialRouteName="Home" />}
        </Drawer.Screen>
        <Drawer.Screen name="Students" options={{ title: 'Students' }}>
          {() => <TabNavigator initialRouteName="Students" />}
        </Drawer.Screen>
        <Drawer.Screen name="API" options={{ title: 'API' }}>
          {() => <TabNavigator initialRouteName="API" />}
        </Drawer.Screen>
        <Drawer.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
      </Drawer.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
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
    marginTop: 12,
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
  profileInfo: {
    marginBottom: 24,
  },
  profileItem: {
    fontSize: 16,
    marginBottom: 10,
  },
});
