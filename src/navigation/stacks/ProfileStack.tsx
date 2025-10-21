// src/navigation/stacks/ProfileStack.tsx
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { ProfileStackParamList } from '../types'
// @ts-ignore
import { ProfileScreen } from '../../screens/profile/ProfileScreen'
// @ts-ignore - Importación temporal hasta que TypeScript refresque
import { EditProfileScreen } from '../../screens/profile/EditProfileScreen'

const Stack = createNativeStackNavigator<ProfileStackParamList>()

export function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{
          headerShown: true,
          title: 'Editar Perfil',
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