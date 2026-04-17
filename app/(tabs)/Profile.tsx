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
interface ProfileDetail {
  label: string;
  value: string;
  iconName: string;
}

const ProfileContent: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'Personal' | 'Contact'>('Personal');

  const personalDetails: ProfileDetail[] = [
    { label: 'Student Id', value: '1111101', iconName: 'card-account-details-outline' },
    { label: 'Adm. No.', value: '2872', iconName: 'file-document-outline' },
    { label: 'Name', value: 'Abdul Ahad Khan', iconName: 'account-outline' },
    { label: 'Class', value: 'X C', iconName: 'google-classroom' },
    { label: 'Father Name', value: 'REHMAT AKMAL KHAN', iconName: 'account-tie-outline' },
    { label: 'Mother Name', value: 'NISHI NIGAR', iconName: 'account-heart-outline' },
    { label: 'Date of Birth', value: '16-09-2010', iconName: 'calendar-cake' },
  ];

  const contactDetails: ProfileDetail[] = [
    { label: "Father's Mobile", value: '+91 9876543210', iconName: 'phone-outline' },
    { label: "Mother's Mobile", value: '+91 8765437777', iconName: 'phone-outline' },
    { label: 'Alternative No.', value: '0123-456789', iconName: 'cellphone-dock' },
    { label: 'Email Address', value: 'ahad.khan@school.com', iconName: 'email-outline' },
    { label: 'Current Address', value: '18, Pital Nagri, Moradabad, UP', iconName: 'home-map-marker' },
    { label: 'Permanent Address', value: 'Same as Current', iconName: 'map-marker-check-outline' },
  ];

  // Determine which data to show based on state
  const displayData = activeTab === 'Personal' ? personalDetails : contactDetails;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3F419B" />
      
      {/* Header Section */}
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Abdul Ahad Khan</Text>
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
        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'Personal' && styles.activeTab]} 
            onPress={() => setActiveTab('Personal')}
          >
            <Text style={[styles.tabText, activeTab === 'Personal' && styles.activeTabText]}>
              Personal Details
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'Contact' && styles.activeTab]} 
            onPress={() => setActiveTab('Contact')}
          >
            <Text style={[styles.tabText, activeTab === 'Contact' && styles.activeTabText]}>
              Contact Details
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content Card */}
        <View style={styles.glassCard}>
          {displayData.map((detail, index) => (
            <View 
              key={index} 
              style={[
                styles.detailRow, 
                index === displayData.length - 1 && { borderBottomWidth: 0 }
              ]}
            >
              <View style={styles.iconCircle}>
                <MaterialIcons name={detail.iconName as any} size={22} color="#6366f1" />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.label}>{detail.label}</Text>
                <Text style={styles.value}>{detail.value}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default function ProfileScreen() {
  return (
    <SafeAreaProvider>
      <ProfileContent />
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
  activeTab: { backgroundColor: '#3F419B', elevation: 3, shadowColor: '#FF9800', shadowOpacity: 0.3, shadowRadius: 5 },
  tabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
  activeTabText: { color: '#FFF' },
  glassCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#6366f110',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: { flex: 1 },
  label: { fontSize: 11, fontWeight: '800', color: '#6366f1', marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.5 },
  value: { fontSize: 15, fontWeight: '600', color: '#1E293B' },
});