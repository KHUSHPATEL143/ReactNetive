import { Tabs } from 'expo-router';
import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === 'index'
              ? 'home'
              : route.name === 'students'
              ? 'school'
              : 'cloud';
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="students"
        options={{
          title: 'Students',
        }}
      />
      <Tabs.Screen
        name="api"
        options={{
          title: 'API',
        }}
      />
    </Tabs>
  );
}
