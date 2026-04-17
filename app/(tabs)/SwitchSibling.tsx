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
interface Sibling {
  id: string;
  name: string;
  className: string;
  dob: string;
  smsNumber: string;
  isActive?: boolean;
}

const SiblingContent: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const siblings: Sibling[] = [
    { 
      id: '1', 
      name: 'Abdul Ahad Khan', 
      className: 'X C', 
      dob: '16-09-2010', 
      smsNumber: '9837786400',
      isActive: true 
    },
    { 
      id: '2', 
      name: 'Aliza Bushra Khan', 
      className: 'XII Science A', 
      dob: '18-12-2007', 
      smsNumber: '9837786400' 
    },
    { 
      id: '3', 
      name: 'Khushi Khan', 
      className: 'XII Science A', 
      dob: '28-09-2005', 
      smsNumber: '9837786400' 
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3F419B" />

      {/* Modern Header */}
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Switch Siblings</Text>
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
        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusIconWrapper}>
            <MaterialIcons name="account-group-outline" size={24} color="#FFF" />
          </View>
          <View>
            <Text style={styles.statusTitle}>Sibling Status</Text>
            <Text style={styles.statusSub}>No. of Siblings Associated: {siblings.length}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Select Account</Text>

        {/* Sibling Cards */}
        {siblings.map((sibling) => (
          <TouchableOpacity 
            key={sibling.id} 
            activeOpacity={0.8}
            style={[styles.siblingCard, sibling.isActive && styles.activeCard]}
          >
            <View style={styles.cardHeader}>
              <View style={styles.nameContainer}>
                <Text style={styles.siblingName}>{sibling.name}</Text>
                <View style={styles.classBadge}>
                  <Text style={styles.classText}>{sibling.className}</Text>
                </View>
              </View>
              {sibling.isActive && (
                <MaterialIcons name="check-circle" size={24} color="#6366f1" />
              )}
            </View>

            <View style={styles.divider} />

            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>DATE OF BIRTH</Text>
                <Text style={styles.detailValue}>{sibling.dob}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>SMS NUMBER</Text>
                <Text style={styles.detailValue}>{sibling.smsNumber}</Text>
              </View>
            </View>

            {!sibling.isActive && (
              <View style={styles.switchAction}>
                <Text style={styles.switchText}>Click to Switch</Text>
                <Ionicons name="swap-horizontal" size={16} color="#10b981" />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default function SwitchSiblingScreen() {
  return (
    <SafeAreaProvider>
      <SiblingContent />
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
  
  statusCard: {
    backgroundColor: '#3F419B',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    elevation: 4,
    shadowColor: '#3F419B',
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  statusIconWrapper: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  statusTitle: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  statusSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },

  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#94a3b8', marginBottom: 15, letterSpacing: 0.5, textTransform: 'uppercase' },
  
  siblingCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  activeCard: {
    borderColor: '#6366f130',
    backgroundColor: '#F5F6FF', // Very subtle indigo tint for the active one
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  nameContainer: { flex: 1 },
  siblingName: { fontSize: 17, fontWeight: '700', color: '#1E293B' },
  classBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#6366f110',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 6,
  },
  classText: { color: '#6366f1', fontSize: 11, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 12 },
  detailsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  detailItem: { flex: 1 },
  detailLabel: { fontSize: 10, fontWeight: '800', color: '#94a3b8', marginBottom: 4 },
  detailValue: { fontSize: 14, fontWeight: '600', color: '#475569' },
  
  switchAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  switchText: { fontSize: 13, fontWeight: '700', color: '#10b981', marginRight: 6 },
});