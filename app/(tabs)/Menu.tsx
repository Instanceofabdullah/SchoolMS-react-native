import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

// --- Interfaces ---
interface MenuItem {
  label: string;
  iconName: string;
  route: string;
}

interface MenuSection {
  title: string;
  data: MenuItem[];
}

const MenuContent: React.FC = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const menuData: MenuSection[] = [
    {
      title: 'PROFILE',
      data: [
        { label: "Student's Profile", iconName: "account-outline", route: '/Profile' },
        { label: "Switch Sibling", iconName: "account-switch-outline", route: '/SwitchSibling' },
      ],
      
    },
    {
      title: 'ATTENDANCE',
      data: [{ label: "View Attendance", iconName: "calendar-check-outline", route: '/Attendence' }],
    },
    {
      title: 'FEES',
      data: [
        { label: "Pay Fees", iconName: "wallet-outline", route: '/Fees' },
        { label: "Fee Receipts", iconName: "file-eye-outline", route: '/Fees' },
      ],
    },
    {
      title: 'EXAMINATION',
      data: [
        { label: "View Exam Marks", iconName: "message-text-outline", route: '/' },
        { label: "View Report Card", iconName: "file-certificate-outline", route: '/' },
        { label: "Exam Date Sheet", iconName: "calendar-range", route: '/' },
      ],
    },
    {
      title: 'ASSIGNMENT / H.W.',
      data: [
        { label: "Download Assignment", iconName: "file-download-outline", route: '/Assignment' },
        { label: "Submit Solutions", iconName: "file-upload-outline", route: '/' },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      
      {/* Reusable Modern Header */}
      <View style={[styles.headerSection, { paddingTop: insets.top + 20 }]}>
        <View>
          <Text style={styles.greetingText}>Settings &</Text>
          <Text style={styles.userNameText}>Menu</Text>
        </View>
        <TouchableOpacity 
           style={styles.closeButton} 
           onPress={() => router.back()}
        >
          <Ionicons name="close" size={24} color="#1e293b" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}
      >
        {menuData.map((section, sectionIdx) => (
          <View key={section.title + sectionIdx} style={styles.sectionWrapper}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            
            {/* Glass-style Container */}
            <View style={styles.glassCard}>
              {section.data.map((item, itemIdx) => (
                <TouchableOpacity 
                  key={item.label + itemIdx} 
                  onPress={() => { router.push(item.route as any)}}
                  style={[
                    styles.menuItem, 
                    itemIdx === section.data.length - 1 && { borderBottomWidth: 0 }
                  ]}
                  activeOpacity={0.7}
                >
                  <View style={styles.itemLeft}>
                    <View style={styles.iconBackground}>
                      <MaterialIcons name={item.iconName as any} size={22} color="#6366f1" />
                    </View>
                    <Text style={styles.itemLabel}>{item.label}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Synchronized Bottom Nav */}
      <View style={[styles.navBar, { paddingBottom: insets.bottom + 10 }]}>
        <BottomTab icon="home-outline" label="Home" onPress={() => router.push("/")} />
        <BottomTab icon="bell-outline" label="Alerts" />
        <BottomTab icon="account-group-outline" label="Siblings" />
        <BottomTab icon="cog" label="Settings" active />
      </View>
    </View>
  );
};

const BottomTab = ({ icon, active, onPress }: any) => (
  <TouchableOpacity style={styles.tab} onPress={onPress}>
    <MaterialIcons name={icon} size={26} color={active ? "#6366f1" : "#94a3b8"} />
    {active && <View style={styles.activeDot} />}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 10,
  },
  greetingText: { fontSize: 16, color: '#64748b', fontWeight: '500' },
  userNameText: { fontSize: 24, color: '#1e293b', fontWeight: '800' },
  closeButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },
  sectionWrapper: {
    marginTop: 25,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94a3b8',
    marginBottom: 12,
    letterSpacing: 1,
  },
  glassCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    // Soft shadow to match your Home cards
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 15,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBackground: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#6366f110', // Light indigo tint
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  itemLabel: { fontSize: 15, fontWeight: '600', color: '#334155' },
  navBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 15,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    elevation: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
  },
  tab: { alignItems: 'center', justifyContent: 'center' },
  activeDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: '#6366f1', marginTop: 4 },
});

export default function App() {
  return (
    <SafeAreaProvider>
      <MenuContent />
    </SafeAreaProvider>
  );
}