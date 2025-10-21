// src/screens/search/ResultsScreen.tsx
import React from 'react'
import { View, Text, ScrollView } from 'react-native'

export function ResultsScreen() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl font-bold text-gray-900 mb-4">
          📋 Resultados
        </Text>
        <Text className="text-gray-600">
          Pantalla de resultados detallados
        </Text>
      </View>
    </ScrollView>
  )
}
