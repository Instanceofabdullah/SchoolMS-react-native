import React from 'react';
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
interface Assignment {
  subject: string;
  uploadDate: string;
  iconName: string;
}

const AssignmentContent: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const assignments: Assignment[] = [
    { subject: 'English', uploadDate: '03-04-2025', iconName: 'book-outline' },
    { subject: 'Hindi', uploadDate: '03-04-2025', iconName: 'translate' },
    { subject: 'Mathematics', uploadDate: '09-05-2025', iconName: 'calculator-variant-outline' },
    { subject: 'Science', uploadDate: '03-04-2025', iconName: 'flask-outline' },
    { subject: 'Social Science', uploadDate: '03-04-2025', iconName: 'earth' },
    { subject: 'Art Education', uploadDate: '03-04-2025', iconName: 'palette-outline' },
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
          <Text style={styles.headerName}>Assignments / H.W.</Text>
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
        {/* Modern Subject Banner */}
        <View style={styles.bannerCard}>
          <View style={styles.bannerIconWrapper}>
            <MaterialIcons name="notebook-edit-outline" size={24} color="#FFF" />
          </View>
          <Text style={styles.bannerTitle}>Current Assignments</Text>
        </View>

        <Text style={styles.sectionTitle}>Recent Uploads</Text>

        {/* Assignment List Card */}
        <View style={styles.glassCard}>
          {assignments.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              activeOpacity={0.7}
              style={[
                styles.itemRow, 
                index === assignments.length - 1 && { borderBottomWidth: 0 }
              ]}
            >
              <View style={styles.itemLeft}>
                <View style={styles.iconCircle}>
                  <MaterialIcons name={item.iconName as any} size={22} color="#6366f1" />
                </View>
                <View>
                  <Text style={styles.subjectText}>{item.subject}</Text>
                  <Text style={styles.dateLabel}>Uploaded on: <Text style={styles.dateValue}>{item.uploadDate}</Text></Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default function AssignmentScreen() {
  return (
    <SafeAreaProvider>
      <AssignmentContent />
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
  headerName: { color: '#FFF', fontSize: 18, fontWeight: '700', marginRight: 15 },
  headerAvatar: { width: 50, height: 50, borderRadius: 15, borderWidth: 2, borderColor: '#FFF' },
  scrollContent: { paddingHorizontal: 24, paddingTop: 25, paddingBottom: 40 },
  
  bannerCard: {
    backgroundColor: '#3F419B',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    elevation: 4,
    shadowColor: '#3F419B',
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  bannerIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  bannerTitle: { color: '#FFF', fontSize: 16, fontWeight: '700' },

  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#94a3b8', marginBottom: 15, letterSpacing: 0.5, textTransform: 'uppercase' },
  
  glassCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    overflow: 'hidden'
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#6366f110',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  subjectText: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
  dateLabel: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  dateValue: { color: '#64748b', fontWeight: '600' },
});