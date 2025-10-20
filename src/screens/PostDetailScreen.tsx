// src/screens/PostDetailScreen.tsx
import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { BlogStackParamList } from '../navigation/types'
import { getPostById } from '../data/posts'

/**
 * PostDetailScreen - Detalle completo de un post
 *
 * ¿Qué hace?
 * Muestra el contenido completo de un artículo
 *
 * ¿Para qué?
 * Permitir al usuario leer el artículo completo
 *
 * ¿Cómo funciona?
 * 1. Recibe postId como parámetro de navegación
 * 2. Busca el post en los datos
 * 3. Muestra título, autor, fecha y contenido completo
 */

type Props = NativeStackScreenProps<BlogStackParamList, 'PostDetail'>

export function PostDetailScreen({ route, navigation }: Props) {
  // Extraer el ID del post de los parámetros de navegación
  const { postId } = route.params

  // Buscar el post por ID
  const post = getPostById(postId)

  // Manejo de error: post no encontrado
  if (!post) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-4">
        <Text className="text-xl font-bold text-gray-900 mb-2">
          ❌ Post no encontrado
        </Text>
        <Text className="text-gray-600 text-center mb-4">
          El artículo que buscas no existe o fue eliminado.
        </Text>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="bg-blue-500 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-semibold">Volver</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        {/* Header con categoría */}
        <View className="flex-row items-center mb-3">
          <View className="bg-blue-100 px-3 py-1 rounded-full">
            <Text className="text-blue-600 text-xs font-semibold">
              {post.category}
            </Text>
          </View>
        </View>

        {/* Título */}
        <Text className="text-3xl font-bold text-gray-900 mb-4">
          {post.title}
        </Text>

        {/* Metadata */}
        <View className="flex-row items-center justify-between mb-6 pb-4 border-b border-gray-200">
          <View>
            <Text className="text-sm text-gray-600">Por {post.author}</Text>
            <Text className="text-xs text-gray-400 mt-1">{post.date}</Text>
          </View>
        </View>

        {/* Contenido */}
        <Text className="text-base text-gray-700 leading-6">
          {post.content}
        </Text>

        {/* Acciones */}
        <View className="mt-8 pt-6 border-t border-gray-200">
          <Text className="text-lg font-bold text-gray-900 mb-3">
            ¿Te gustó este artículo?
          </Text>
          <View className="flex-row gap-3">
            <TouchableOpacity 
              onPress={() => Alert.alert('¡Gracias!', 'Apreciamos tu feedback')}
              className="flex-1 bg-blue-500 py-3 rounded-lg items-center">
              <Text className="text-white font-semibold">👍 Me gusta</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => Alert.alert('Guardado', 'Artículo guardado en favoritos')}
              className="flex-1 bg-gray-200 py-3 rounded-lg items-center">
              <Text className="text-gray-700 font-semibold">🔖 Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Botón volver */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="mt-6 mb-4 py-3 border border-gray-300 rounded-lg items-center"
          accessibilityLabel="Volver a la lista de posts"
        >
          <Text className="text-gray-700 font-semibold">
            ← Volver a la lista
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}