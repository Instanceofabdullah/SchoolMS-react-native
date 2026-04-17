import React, { useState } from 'react';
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

// --- Interfaces ---
interface FeeCycle {
  id: string;
  period: string;
  isSelected: boolean;
}

interface Receipt {
  id: string;
  period: string;
  paidDate: string;
  amount: string;
}

const MergedFeesContent: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'Pay' | 'Receipts'>('Pay');
  
  // Selection State for Pay Fees
  const [cycles, setCycles] = useState<FeeCycle[]>([
    { id: '1', period: "Apr-Jun'26", isSelected: false },
    { id: '2', period: "Jul-Sep'26", isSelected: false },
    { id: '3', period: "Oct-Dec'26", isSelected: false },
    { id: '4', period: "Jan-Mar'27", isSelected: false },
  ]);

  // Data for Receipts
  const receipts: Receipt[] = [
    { id: 'r1', period: "Jan'26-Mar'26", paidDate: '14-02-2026', amount: '12500' },
    { id: 'r2', period: "Oct'25-Dec'25", paidDate: '08-12-2025', amount: '16500' },
    { id: 'r3', period: "Apr'25-Sep'25", paidDate: '19-09-2025', amount: '6500' },
  ];

  const toggleCycle = (id: string) => {
    setCycles(prev => prev.map(item => 
      item.id === id ? { ...item, isSelected: !item.isSelected } : item
    ));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3F419B" />

      {/* Synchronized Header */}
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Fees</Text>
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
        {/* Modern Toggle Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'Pay' && styles.activeTab]} 
            onPress={() => setActiveTab('Pay')}
          >
            <Text style={[styles.tabText, activeTab === 'Pay' && styles.activeTabText]}>
              Pay Fees
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'Receipts' && styles.activeTab]} 
            onPress={() => setActiveTab('Receipts')}
          >
            <Text style={[styles.tabText, activeTab === 'Receipts' && styles.activeTabText]}>
              Fee Receipts
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'Pay' ? (
          <View>
            {/* Payment Selection View */}
            <View style={styles.noteCard}>
              <Ionicons name="information-circle-outline" size={20} color="#6366f1" />
              <Text style={styles.noteText}>
                Select checkbox against month and click on Pay Now
              </Text>
            </View>

            <View style={styles.glassCard}>
              <View style={styles.tableHeader}>
                <Text style={styles.tableHeaderText}>MONTH</Text>
                <Text style={styles.tableHeaderText}>SELECT</Text>
              </View>
              {cycles.map((item, index) => (
                <TouchableOpacity 
                  key={item.id} 
                  onPress={() => toggleCycle(item.id)}
                  style={[styles.tableRow, index === cycles.length - 1 && { borderBottomWidth: 0 }]}
                >
                  <View style={styles.monthCol}>
                    <View style={styles.iconCircle}><MaterialIcons name="calendar-check" size={18} color="#6366f1" /></View>
                    <Text style={styles.monthText}>{item.period}</Text>
                  </View>
                  <Ionicons 
                    name={item.isSelected ? "checkbox" : "square-outline"} 
                    size={24} 
                    color={item.isSelected ? "#6366f1" : "#cbd5e1"} 
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <View>
            {/* Receipts View */}
            <View style={[styles.noteCard, { backgroundColor: '#f1f5f9' }]}>
              <Ionicons name="time-outline" size={20} color="#64748b" />
              <Text style={styles.noteText}>Wait 2-3 working days for reconciliation if payment is missing.</Text>
            </View>

            {receipts.map((item) => (
              <View key={item.id} style={styles.receiptCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.periodText}>{item.period}</Text>
                  <View style={styles.paidBadge}>
                    <Text style={styles.paidBadgeText}>PAID</Text>
                  </View>
                </View>
                <View style={styles.detailsRow}>
                  <View><Text style={styles.detailLabel}>PAID ON</Text><Text style={styles.detailValue}>{item.paidDate}</Text></View>
                  <View style={{ alignItems: 'flex-end' }}><Text style={styles.detailLabel}>AMOUNT</Text><Text style={styles.amountText}>Rs {item.amount}</Text></View>
                </View>
                <TouchableOpacity style={styles.downloadButton}>
                  <MaterialIcons name="file-download" size={18} color="#6366f1" />
                  <Text style={styles.downloadText}>Download Receipt</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {activeTab === 'Pay' && (
        <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 15 }]}>
          <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>Pay Now</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default function FeesScreen() {
  return (
    <SafeAreaProvider>
      <MergedFeesContent />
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
  backButton: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  headerInfo: { flexDirection: 'row', alignItems: 'center' },
  headerName: { color: '#FFF', fontSize: 18, fontWeight: '700', marginRight: 15 },
  headerAvatar: { width: 50, height: 50, borderRadius: 15, borderWidth: 2, borderColor: '#FFF' },
  scrollContent: { paddingHorizontal: 24, paddingTop: 25, paddingBottom: 120 },
  
  tabContainer: { flexDirection: 'row', backgroundColor: '#E2E8F0', borderRadius: 16, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  activeTab: { backgroundColor: '#3F419B', elevation: 3, shadowColor: '#FF9800', shadowOpacity: 0.3, shadowRadius: 5 },
  tabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
  activeTabText: { color: '#FFF' },

  noteCard: { flexDirection: 'row', backgroundColor: '#6366f108', padding: 12, borderRadius: 12, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#6366f120' },
  noteText: { flex: 1, fontSize: 11, color: '#475569', marginLeft: 10, lineHeight: 16 },

  glassCard: { backgroundColor: '#FFF', borderRadius: 24, borderWidth: 1, borderColor: '#f1f5f9', elevation: 2, overflow: 'hidden' },
  tableHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: '#F8FAFC', borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  tableHeaderText: { fontSize: 11, fontWeight: '800', color: '#6366f1' },
  tableRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  monthCol: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#6366f110', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  monthText: { fontSize: 15, fontWeight: '600', color: '#334155' },

  receiptCard: { backgroundColor: '#FFF', borderRadius: 24, padding: 20, marginBottom: 16, elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  periodText: { fontSize: 17, fontWeight: '800', color: '#3F419B' },
  paidBadge: { backgroundColor: '#10b98115', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  paidBadgeText: { color: '#10b981', fontSize: 10, fontWeight: '800' },
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  detailLabel: { fontSize: 10, fontWeight: '800', color: '#94a3b8', marginBottom: 4 },
  detailValue: { fontSize: 14, fontWeight: '600', color: '#475569' },
  amountText: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
  downloadButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 12 },
  downloadText: { color: '#6366f1', fontSize: 14, fontWeight: '700', marginLeft: 8 },

  bottomBar: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '#FFF', paddingHorizontal: 24, paddingTop: 15, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  payButton: { backgroundColor: '#3F419B', borderRadius: 20, height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  payButtonText: { color: '#FFF', fontSize: 18, fontWeight: '700', marginRight: 10 },
});