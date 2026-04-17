import React from 'react';
import { 
  StyleSheet, View, Text, Image, TouchableOpacity, 
  ScrollView, Dimensions, StatusBar, Platform 
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const Home: React.FC = () => {

  const router = useRouter();

  const insets = useSafeAreaInsets();
  
  const menuItems = [
  { title: 'Attendance', icon: 'calendar-check', color: '#10b981', route: '/Attendence' },
  { title: 'Fees', icon: 'wallet-outline', color: '#ec4899', route: '/Fees' },
  { title: 'Assignment', icon: 'notebook-edit-outline', color: '#8b5cf6', route: '/Assignment' },
  { title: 'Circulars', icon: 'bullhorn-variant-outline', color: '#f59e0b', route: '/Notification' },
  { title: 'Switch Sibling', icon: 'account-child-circle', color: '#6366f1', route: '/SwitchSibling' },
  { title: 'More', icon: 'view-grid-plus-outline', color: '#64748b', route: '/Menu' },
];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}
      >
        {/* Modern Top Header */}
        <View style={[styles.headerSection, { paddingTop: insets.top + 20 }]}>
          <View>
            <Text style={styles.greetingText}>Hello,</Text>
            <Text style={styles.userNameText}>Abdul Ahad Khan</Text>
          </View>
          <TouchableOpacity style={styles.profileWrapper}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1554126807-6b10f6f6692a?w=200' }} 
              style={styles.avatar} 
            />
            <View style={styles.onlineStatus} />
          </TouchableOpacity>
        </View>

        {/* Highlight Stats / Quick Info */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>92%</Text>
            <Text style={styles.statLabel}>Attendance</Text>
          </View>
          <View style={[styles.statBox, styles.statBorder]}>
            <Text style={styles.statValue}>04</Text>
            <Text style={styles.statLabel}>Pending Tasks</Text>
          </View>
        </View>

        {/* Refined Grid Menu */}
        <Text style={styles.sectionTitle}>Dashboard</Text>
        <View style={styles.newGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuCard} onPress={() => { router.push(item.route as any)}}>
              <View style={[styles.iconCircle, { backgroundColor: item.color + '15' }]}>
                <MaterialIcons name={item.icon as any} size={28} color={item.color} />
              </View>
              <Text style={styles.menuLabel}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Floating Notification Item */}
        <TouchableOpacity style={styles.modernNotify} onPress={() => router.push('/Notification')}>
          <View style={styles.notifyContent}>
            <View style={styles.notifyIcon}>
              <Ionicons name="notifications" size={20} color="#FFF" />
            </View>
            <View>
              <Text style={styles.notifyTitle}>New Circular Released</Text>
              <Text style={styles.notifySub}>Final exam schedule is out now.</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
        </TouchableOpacity>

      </ScrollView>

      {/* Modern Bottom Nav */}
      <View style={[styles.navBar, { paddingBottom: insets.bottom + 10 }]}>
        <BottomTab icon="home-variant" label="Home" onPress={() => { router.push("/")}} active />
        <BottomTab icon="bell-outline" label="Alerts" route="/Notification" />
        <BottomTab icon="account-group-outline" label="Siblings" route="/SwitchSibling" />
        <BottomTab icon="cog-outline" label="Settings" route="/Menu" />
      </View>
    </View>
  );
};

const BottomTab = ({ icon, label, active, route }: any) => {
  
  const router = useRouter();

  return (
  <TouchableOpacity style={styles.tab} onPress={() => { router.push(route)}}>
    <MaterialIcons name={icon} size={26} color={active ? "#6366f1" : "#94a3b8"} />
    {active && <View style={styles.activeDot} />}
  </TouchableOpacity>
)};

export default function App() {
  return (
    <SafeAreaProvider>
      <Home />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 25,
  },
  greetingText: { fontSize: 16, color: '#64748b', fontWeight: '500' },
  userNameText: { fontSize: 22, color: '#1e293b', fontWeight: '800' },
  profileWrapper: { position: 'relative' },
  avatar: { width: 55, height: 55, borderRadius: 18, backgroundColor: '#e2e8f0' },
  onlineStatus: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10b981',
    borderWidth: 2,
    borderColor: '#F8FAFC',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#3F419B',
    marginHorizontal: 24,
    borderRadius: 24,
    padding: 20,
    elevation: 8,
    shadowColor: '#3F419B',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statBorder: { borderLeftWidth: 1, borderLeftColor: 'rgba(255,255,255,0.2)' },
  statValue: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#334155', marginHorizontal: 24, marginTop: 30, marginBottom: 15 },
  newGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  menuCard: {
    backgroundColor: '#FFF',
    width: (width / 2) - 24,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },
  iconCircle: { width: 56, height: 56, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  menuLabel: { fontSize: 14, fontWeight: '600', color: '#475569' },
  modernNotify: {
    backgroundColor: '#FFF',
    marginHorizontal: 24,
    marginTop: 10,
    padding: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  notifyContent: { flexDirection: 'row', alignItems: 'center' },
  notifyIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#6366f1', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  notifyTitle: { fontSize: 14, fontWeight: '700', color: '#1e293b' },
  notifySub: { fontSize: 12, color: '#94a3b8', marginTop: 1 },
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
  activeDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: '#6366f1', marginTop: 4 }
});