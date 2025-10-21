// src/screens/home/HomeScreen.tsx
import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { HomeStackParamList} from '../../navigation/types'
import { getUnreadNotificationsCount } from '../../data/mockData'

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>

export function HomeScreen({ navigation }: Props) {
  const unreadCount = getUnreadNotificationsCount()

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>👋 ¡Hola!</Text>
          <Text style={styles.subtitleText}>Bienvenido a tu dashboard</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.blueCard]}>
            <View style={styles.statHeader}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statIcon}>📋</Text>
            </View>
            <Text style={styles.statLabel}>Tareas Activas</Text>
          </View>

          <View style={[styles.statCard, styles.greenCard]}>
            <View style={styles.statHeader}>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statIcon}>✅</Text>
            </View>
            <Text style={styles.statLabel}>Completadas</Text>
          </View>
        </View>

        {/* Notificaciones Card */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Notifications')}
          style={styles.notificationCard}
          activeOpacity={0.7}
        >
          <View style={styles.notificationContent}>
            <View style={styles.notificationIcon}>
              <Text style={styles.notificationEmoji}>🔔</Text>
            </View>
            <View style={styles.notificationText}>
              <Text style={styles.notificationTitle}>Notificaciones</Text>
              {unreadCount > 0 ? (
                <View style={styles.badgeContainer}>
                  <View style={styles.badgeDot} />
                  <Text style={styles.badgeText}>
                    {unreadCount} {unreadCount === 1 ? 'nueva' : 'nuevas'}
                  </Text>
                </View>
              ) : (
                <Text style={styles.notificationSubtitle}>Todo al día</Text>
              )}
            </View>
            <View style={styles.arrowContainer}>
              <Text style={styles.arrowText}>›</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Acciones Rápidas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ Acciones Rápidas</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionCard} activeOpacity={0.7}>
              <View style={[styles.actionIcon, styles.blueBackground]}>
                <Text style={styles.actionEmoji}>📝</Text>
              </View>
              <Text style={styles.actionTitle}>Nueva</Text>
              <Text style={styles.actionSubtitle}>Nota</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} activeOpacity={0.7}>
              <View style={[styles.actionIcon, styles.pinkBackground]}>
                <Text style={styles.actionEmoji}>📷</Text>
              </View>
              <Text style={styles.actionTitle}>Subir</Text>
              <Text style={styles.actionSubtitle}>Foto</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} activeOpacity={0.7}>
              <View style={[styles.actionIcon, styles.greenBackground]}>
                <Text style={styles.actionEmoji}>📊</Text>
              </View>
              <Text style={styles.actionTitle}>Ver</Text>
              <Text style={styles.actionSubtitle}>Stats</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Actividad Reciente */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🕐 Actividad Reciente</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver todo</Text>
            </TouchableOpacity>
          </View>

          {[
            { icon: '✅', title: 'Tarea completada', desc: 'Diseño de interfaz', time: 'Hace 1 hora', bg: '#dcfce7' },
            { icon: '📝', title: 'Nota creada', desc: 'Ideas para el proyecto', time: 'Hace 2 horas', bg: '#dbeafe' },
            { icon: '📷', title: 'Foto subida', desc: 'Mockup final', time: 'Hace 3 horas', bg: '#f3e8ff' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.activityCard} activeOpacity={0.7}>
              <View style={[styles.activityIcon, { backgroundColor: item.bg }]}>
                <Text style={styles.activityEmoji}>{item.icon}</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityDesc}>{item.desc}</Text>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
    marginTop: 8,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: '#64748b',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  blueCard: {
    backgroundColor: '#3b82f6',
  },
  greenCard: {
    backgroundColor: '#10b981',
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statIcon: {
    fontSize: 40,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  notificationCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationIcon: {
    width: 56,
    height: 56,
    backgroundColor: '#a78bfa',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  notificationEmoji: {
    fontSize: 28,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeDot: {
    width: 8,
    height: 8,
    backgroundColor: '#ef4444',
    borderRadius: 4,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ef4444',
  },
  notificationSubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  arrowContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontSize: 20,
    color: '#64748b',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 13,
    color: '#3b82f6',
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  blueBackground: {
    backgroundColor: '#dbeafe',
  },
  pinkBackground: {
    backgroundColor: '#fce7f3',
  },
  greenBackground: {
    backgroundColor: '#dcfce7',
  },
  actionEmoji: {
    fontSize: 24,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  actionSubtitle: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
  activityCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  activityEmoji: {
    fontSize: 20,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  activityDesc: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 11,
    color: '#94a3b8',
  },
})
