import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRouter } from 'expo-router';

// --- Interfaces ---
interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'academic' | 'fee' | 'general';
}

const NotificationsContent: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'Current' | 'Archive'>('Current');

  // Sample data for "Current" notifications
  const notifications: NotificationItem[] = [
    { 
      id: '1', 
      title: 'New Assignment Uploaded', 
      description: 'A new Mathematics assignment has been uploaded for Class X C.', 
      timestamp: '2 hours ago',
      type: 'academic'
    },
    { 
      id: '2', 
      title: 'Fee Reminder', 
      description: 'Quarterly fees for Jul-Sep\'26 are due by the end of this week.', 
      timestamp: '1 day ago',
      type: 'fee'
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3F419B" />

      {/* Synchronized Header */}
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Notifications</Text>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1554126807-6b10f6f6692a?w=200' }} 
            style={styles.headerAvatar} 
          />
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Modern Pill Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'Current' && styles.activeTab]} 
            onPress={() => setActiveTab('Current')}
          >
            <Text style={[styles.tabText, activeTab === 'Current' && styles.activeTabText]}>
              Current
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'Archive' && styles.activeTab]} 
            onPress={() => setActiveTab('Archive')}
          >
            <Text style={[styles.tabText, activeTab === 'Archive' && styles.activeTabText]}>
              Archive
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'Current' ? (
          <View>
            {notifications.map((item) => (
              <TouchableOpacity key={item.id} style={styles.notificationCard} activeOpacity={0.8}>
                <View style={styles.cardAccent} />
                <View style={styles.cardBody}>
                  <View style={styles.cardTopRow}>
                    <View style={styles.iconWrapper}>
                      <MaterialIcons 
                        name={item.type === 'fee' ? 'cash' : 'bell-outline'} 
                        size={20} 
                        color="#6366f1" 
                      />
                    </View>
                    <Text style={styles.timeText}>{item.timestamp}</Text>
                  </View>
                  <Text style={styles.notiTitle}>{item.title}</Text>
                  <Text style={styles.notiDesc}>{item.description}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="archive-outline" size={60} color="#cbd5e1" />
            <Text style={styles.emptyText}>No archived notifications</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default function NotificationsScreen() {
  return (
    <SafeAreaProvider>
      <NotificationsContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    backgroundColor: '#3F419B',
    paddingHorizontal: 24,
    paddingBottom: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: { flexDirection: 'row', alignItems: 'center' },
  headerName: { color: '#FFF', fontSize: 20, fontWeight: '700', marginRight: 15 },
  headerAvatar: { width: 50, height: 50, borderRadius: 15, borderWidth: 2, borderColor: '#FFF' },
  scrollContent: { paddingHorizontal: 24, paddingTop: 25, paddingBottom: 40 },
  
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 16,
    padding: 4,
    marginBottom: 25,
  },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  activeTab: { 
    backgroundColor: '#3F419B', 
    elevation: 3, 
    shadowColor: '#3F419B', 
    shadowOpacity: 0.3, 
    shadowRadius: 5 
  },
  tabText: { fontSize: 14, fontWeight: '700', color: '#64748b' },
  activeTabText: { color: '#FFF' },

  notificationCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginBottom: 16,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cardAccent: { width: 5, backgroundColor: '#6366f1' },
  cardBody: { flex: 1, padding: 16 },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#6366f110',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: { fontSize: 11, color: '#94a3b8', fontWeight: '600' },
  notiTitle: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
  notiDesc: { fontSize: 13, color: '#64748b', lineHeight: 18 },

  emptyState: { alignItems: 'center', marginTop: 100 },
  emptyText: { marginTop: 15, fontSize: 16, color: '#94a3b8', fontWeight: '600' },
});