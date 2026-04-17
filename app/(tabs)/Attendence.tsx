import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

// --- Interfaces ---
interface AttendanceData {
  month: string;
  percentage: number;
}

const AttendanceContent: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const attendanceData: AttendanceData[] = [
    { month: 'Apr 26', percentage: 38 },
    { month: 'May 26', percentage: 0 },
    { month: 'Jun 26', percentage: 0 },
    { month: 'Jul 26', percentage: 0 },
    { month: 'Aug 26', percentage: 0 },
    { month: 'Sep 26', percentage: 0 },
    { month: 'Oct 26', percentage: 0 },
    { month: 'Nov 26', percentage: 0 },
    { month: 'Dec 26', percentage: 0 },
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
          <Text style={styles.headerName}>Attendance</Text>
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
        {/* Visual Chart Card */}
        <View style={styles.chartCard}>
          <Text style={styles.yearTitle}>Academic Year 2026-27</Text>
          
          <View style={styles.chartContainer}>
            {/* Simple Modern Bar Chart Representation */}
            {attendanceData.slice(0, 6).map((item, index) => (
              <View key={index} style={styles.barWrapper}>
                <View style={styles.barBackground}>
                  <View 
                    style={[
                      styles.barFill, 
                      { height: `${item.percentage}%`, backgroundColor: item.percentage > 0 ? '#6366f1' : '#E2E8F0' }
                    ]} 
                  />
                </View>
                <Text style={styles.barLabel}>{item.month.split(' ')[0]}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Data Table Glass Card */}
        <Text style={styles.sectionTitle}>Monthly Breakdown</Text>
        <View style={styles.glassCard}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>MONTH</Text>
            <Text style={styles.tableHeaderText}>ATTENDANCE (%)</Text>
          </View>
          
          {attendanceData.map((item, index) => (
            <View 
              key={index} 
              style={[
                styles.tableRow, 
                index === attendanceData.length - 1 && { borderBottomWidth: 0 }
              ]}
            >
              <View style={styles.monthCol}>
                <View style={styles.iconCircle}>
                  <MaterialIcons name="calendar-month-outline" size={18} color="#6366f1" />
                </View>
                <Text style={styles.monthText}>{item.month}</Text>
              </View>
              
              <View style={styles.percentageCol}>
                <Text style={[
                  styles.percentageText, 
                  item.percentage > 0 ? { color: '#10b981' } : { color: '#94a3b8' }
                ]}>
                  {item.percentage}%
                </Text>
                <Ionicons 
                  name={item.percentage > 75 ? "checkmark-circle" : "alert-circle-outline"} 
                  size={16} 
                  color={item.percentage > 75 ? "#10b981" : "#cbd5e1"} 
                  style={{ marginLeft: 8 }}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default function AttendanceScreen() {
  return (
    <SafeAreaProvider>
      <AttendanceContent />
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
  
  chartCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    elevation: 4,
    shadowColor: '#6366f1',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  yearTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B', textAlign: 'center', marginBottom: 20 },
  chartContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-end', 
    height: 120,
    paddingHorizontal: 10
  },
  barWrapper: { alignItems: 'center', flex: 1 },
  barBackground: { width: 12, height: 80, backgroundColor: '#F1F5F9', borderRadius: 6, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 6 },
  barLabel: { fontSize: 10, color: '#94a3b8', marginTop: 8, fontWeight: '600' },

  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#94a3b8', marginBottom: 15, letterSpacing: 0.5 },
  glassCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  tableHeaderText: { fontSize: 11, fontWeight: '800', color: '#6366f1', letterSpacing: 0.5 },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  monthCol: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#6366f110',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  monthText: { fontSize: 15, fontWeight: '600', color: '#334155' },
  percentageCol: { flexDirection: 'row', alignItems: 'center' },
  percentageText: { fontSize: 15, fontWeight: '700' },
});