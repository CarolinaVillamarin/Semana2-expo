// src/navigation/stacks/HomeStack.tsx
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { HomeStackParamList } from '../types'
// @ts-ignore
import { HomeScreen } from '../../screens/home/HomeScreen'
// @ts-ignore - Importación temporal hasta que TypeScript refresque
import { NotificationsScreen } from '../../screens/home/NotificationsScreen'

const Stack = createNativeStackNavigator<HomeStackParamList>()

export function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{
          headerShown: true,
          title: 'Notificaciones',
          headerStyle: {
            backgroundColor: '#3b82f6',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerBackTitle: 'Atrás',
        }}
      />
    </Stack.Navigator>
  )
}