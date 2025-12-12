import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
  Modal,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, SHADOWS, BORDER_RADIUS } from '../constants';
import LiveElectionTracker from '../components/LiveElectionTracker';
import VolunteerEngagementHub from '../components/VolunteerEngagementHub';
import LocationSelector from '../components/LocationSelector';
import AgentCoordinationHub from '../components/AgentCoordinationHub';

const { width } = Dimensions.get('window');

// Dummy data for demonstration with gradient colors
const quickStats = [
  { 
    title: 'Active Members', 
    value: '2.5M+', 
    icon: 'people', 
    gradientColors: COLORS.gradients.primary,
    shadowColor: COLORS.primary 
  },
  { 
    title: 'Events This Month', 
    value: '156', 
    icon: 'calendar', 
    gradientColors: COLORS.gradients.secondary,
    shadowColor: COLORS.secondary 
  },
  { 
    title: 'Volunteer Hours', 
    value: '12.8K', 
    icon: 'time', 
    gradientColors: COLORS.gradients.accent,
    shadowColor: COLORS.accent 
  },
  { 
    title: 'States Active', 
    value: '37', 
    icon: 'location', 
    gradientColors: COLORS.gradients.warning,
    shadowColor: COLORS.warning 
  },
];

const recentNews = [
  {
    id: 1,
    title: 'President Tinubu Launches New Infrastructure Initiative',
    summary: 'Comprehensive road and rail development across Nigeria',
    time: '2 hours ago',
    urgent: true,
  },
  {
    id: 2,
    title: 'Youth Wing Hosts Leadership Summit',
    summary: 'Empowering next generation of political leaders',
    time: '5 hours ago',
    urgent: false,
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Ward Meeting - Ikeja North',
    date: 'Today, 6:00 PM',
    location: 'Community Hall, Ikeja',
    day: '15',
    month: 'Jan',
  },
  {
    id: 2,
    title: 'State Convention - Lagos',
    date: 'Tomorrow, 10:00 AM',
    location: 'Teslim Balogun Stadium',
    day: '16',
    month: 'Jan',
  },
];

// Activity timeline data
const recentActivity = [
  {
    id: 1,
    type: 'event',
    title: 'Attended Ward Meeting',
    description: 'Ikeja North Community Center',
    time: '2 hours ago',
    icon: 'people',
    color: COLORS.primary,
  },
  {
    id: 2,
    type: 'achievement',
    title: 'Volunteer Badge Earned',
    description: '50 hours of community service',
    time: 'Yesterday',
    icon: 'trophy',
    color: COLORS.accent,
  },
  {
    id: 3,
    type: 'dues',
    title: 'Membership Dues Paid',
    description: 'Annual subscription renewed',
    time: '3 days ago',
    icon: 'card',
    color: COLORS.secondary,
  },
];

export default function HomeScreen() {
  const [showElectionTracker, setShowElectionTracker] = useState(false);
  const [showVolunteerHub, setShowVolunteerHub] = useState(false);
  const [showLocationSelector, setShowLocationSelector] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAgentHub, setShowAgentHub] = useState(false);
  
  // Animation for live indicator pulse
  const pulseAnim = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.3,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  const handleMenuPress = () => {
    setShowMenu(true);
  };

  const handleLogout = () => {
    setShowMenu(false);
    // Small delay to ensure modal closes before alert shows
    setTimeout(() => {
      Alert.alert(
        "Confirm Logout",
        "Are you sure you want to logout?",
        [
          {
            text: "Cancel",
            style: "cancel"
          },
          {
            text: "Logout",
            style: "destructive",
            onPress: () => {
              // TODO: Implement actual logout logic here
              console.log('User logged out');
            }
          }
        ]
      );
    }, 100);
  };

  return (
    <>
      <LinearGradient
        colors={[COLORS.gradients.background[0], COLORS.gradients.background[1]]}
        style={styles.container}
      >
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
      {/* Welcome Header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.welcomeSection}
      >
        <View style={styles.welcomeRow}>
          {/* User Avatar with Gradient Border */}
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.1)']}
              style={styles.avatarGradient}
            >
              <View style={styles.avatarInner}>
                <Text style={styles.avatarText}>AJ</Text>
              </View>
            </LinearGradient>
          </View>
          
          <View style={styles.welcomeContent}>
            <Text style={styles.welcomeGreeting}>Fáilte back,</Text>
            <Text style={styles.userName}>Adebayo Johnson</Text>
            <View style={styles.userRoleBadge}>
              <Ionicons name="shield-checkmark" size={12} color={COLORS.surface} style={{ marginRight: 4 }} />
              <Text style={styles.userRole}>Ward Executive • Ikeja North</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications" size={22} color={COLORS.surface} />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={handleMenuPress}
          >
            <Ionicons name="ellipsis-vertical" size={22} color={COLORS.surface} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Quick Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowElectionTracker(true)}
          >
            <View style={[styles.actionIconContainer, { backgroundColor: `${COLORS.primary}15` }]}>
              <Ionicons name="pulse" size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Live Results</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowAgentHub(true)}
          >
            <View style={[styles.actionIconContainer, { backgroundColor: `${COLORS.error}15` }]}>
              <Ionicons name="shield-checkmark" size={24} color={COLORS.error} />
            </View>
            <Text style={styles.actionText}>Agent Hub</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIconContainer, { backgroundColor: `${COLORS.secondary}15` }]}>
              <Ionicons name="card" size={24} color={COLORS.secondary} />
            </View>
            <Text style={styles.actionText}>Pay Dues</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowLocationSelector(true)}
          >
            <View style={[styles.actionIconContainer, { backgroundColor: `${COLORS.accent}15` }]}>
              <Ionicons name="location" size={24} color={COLORS.accent} />
            </View>
            <Text style={styles.actionText}>Location</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Live Election Ticker */}
      <View style={styles.section}>
        <TouchableOpacity 
          style={styles.liveSection}
          onPress={() => setShowElectionTracker(true)}
        >
          <View style={styles.liveBadge}>
            <Animated.View style={[styles.liveIndicator, { transform: [{ scale: pulseAnim }] }]} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <Text style={styles.liveTicker}>
            🗳️ Lagos LGA Elections: Leading in 15 out of 20 councils • 67% turnout reported
          </Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Agent Coordination Alert */}
      <View style={styles.section}>
        <TouchableOpacity 
          style={[styles.liveSection, { backgroundColor: `${COLORS.error}10`, borderColor: COLORS.error }]}
          onPress={() => setShowAgentHub(true)}
        >
          <View style={[styles.liveBadge, { backgroundColor: COLORS.error }]}>
            <Animated.View style={[styles.liveIndicator, { backgroundColor: '#fff', transform: [{ scale: pulseAnim }] }]} />
            <Text style={styles.liveText}>AGENTS</Text>
          </View>
          <Text style={[styles.liveTicker, { flex: 1 }]}>
            🛡️ 42 agents active • 4 emergency alerts • Tap to coordinate
          </Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.error} />
        </TouchableOpacity>
      </View>

      {/* Recent Activity Timeline */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.activityTimeline}>
          {recentActivity.map((activity, index) => (
            <View key={activity.id} style={styles.activityItem}>
              <View style={styles.timelineConnector}>
                <View style={[styles.timelineDot, { backgroundColor: activity.color }]}>
                  <Ionicons name={activity.icon as any} size={14} color={COLORS.surface} />
                </View>
                {index < recentActivity.length - 1 && <View style={styles.timelineLine} />}
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activityDescription}>{activity.description}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Urgent News */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Latest Updates</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        {recentNews.map((news) => (
          <TouchableOpacity key={news.id} style={styles.newsCard}>
            {news.urgent && (
              <View style={styles.urgentBadge}>
                <Text style={styles.urgentText}>URGENT</Text>
              </View>
            )}
            <Text style={styles.newsTitle}>{news.title}</Text>
            <Text style={styles.newsSummary}>{news.summary}</Text>
            <Text style={styles.newsTime}>{news.time}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Upcoming Events */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Events</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>View Calendar</Text>
          </TouchableOpacity>
        </View>
        {upcomingEvents.map((event) => (
          <TouchableOpacity key={event.id} style={styles.eventCard}>
            <LinearGradient
              colors={[COLORS.primary, COLORS.primaryLight]}
              style={styles.eventDateBadge}
            >
              <Text style={styles.eventDay}>{event.day}</Text>
              <Text style={styles.eventMonth}>{event.month}</Text>
            </LinearGradient>
            <View style={styles.eventDetails}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <View style={styles.eventMeta}>
                <Ionicons name="time-outline" size={14} color={COLORS.primary} />
                <Text style={styles.eventTime}>{event.date}</Text>
              </View>
              <View style={styles.eventMeta}>
                <Ionicons name="location-outline" size={14} color={COLORS.textSecondary} />
                <Text style={styles.eventLocation}>{event.location}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>
        </ScrollView>
      </LinearGradient>

      {/* Innovative Feature Modals */}
      <LiveElectionTracker 
        visible={showElectionTracker} 
        onClose={() => setShowElectionTracker(false)} 
      />
      
      <VolunteerEngagementHub 
        visible={showVolunteerHub} 
        onClose={() => setShowVolunteerHub(false)} 
      />

      <LocationSelector
        visible={showLocationSelector}
        onClose={() => setShowLocationSelector(false)}
        onLocationSelect={(location) => {
          console.log('Selected location:', location);
          setShowLocationSelector(false);
        }}
      />

      <AgentCoordinationHub 
        visible={showAgentHub} 
        onClose={() => setShowAgentHub(false)} 
      />

      {/* User Menu Modal */}
      <Modal
        visible={showMenu}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowMenu(false)}
        >
          <View style={styles.menuModal}>
            {/* User Profile Section */}
            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.profileSection}>
                <View style={styles.profileAvatar}>
                  <Text style={styles.profileInitial}>A</Text>
                </View>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>Adebayo Johnson</Text>
                  <Text style={styles.profileEmail}>adebayo.johnson@email.com</Text>
                </View>
              </View>
            </TouchableOpacity>
            
            {/* Divider */}
            <View style={styles.menuDivider} />
            
            {/* Logout Section */}
            <TouchableOpacity style={styles.logoutItem} onPress={handleLogout}>
              <Ionicons name="log-out" size={20} color={COLORS.error} />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingBottom: 100, // Account for rounded tab bar
  },
  // Enhanced Welcome Section Styles
  welcomeSection: {
    padding: SPACING.lg,
    paddingTop: 60,
    paddingBottom: SPACING.xl,
    flexDirection: 'column',
    borderBottomLeftRadius: BORDER_RADIUS.xl * 1.5,
    borderBottomRightRadius: BORDER_RADIUS.xl * 1.5,
    ...SHADOWS.strong,
  },
  welcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    marginRight: SPACING.md,
  },
  avatarGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
  },
  welcomeContent: {
    flex: 1,
  },
  welcomeGreeting: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    marginBottom: 2,
  },
  welcomeText: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    opacity: 0.95,
    marginBottom: 4,
  },
  userName: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  userRoleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs / 2,
    borderRadius: BORDER_RADIUS.full,
    alignSelf: 'flex-start',
  },
  userRole: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.semibold,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 50,
    right: SPACING.lg,
    gap: SPACING.sm,
  },
  notificationButton: {
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.error,
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationCount: {
    color: COLORS.surface,
    fontSize: 10,
    fontWeight: FONTS.weights.bold,
  },
  menuButton: {
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  section: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    letterSpacing: 0.3,
  },
  seeAllText: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    textDecorationLine: 'underline',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  statCardWrapper: {
    width: (width - SPACING.lg * 2 - SPACING.sm) / 2,
    marginBottom: SPACING.sm,
  },
  statCard: {
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    height: 140,
    overflow: 'hidden',
  },
  iconContainer: {
    padding: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: BORDER_RADIUS.sm,
    alignSelf: 'flex-start',
  },
  spacer: {
    flex: 1,
  },
  statValue: {
    fontSize: FONTS.sizes.hero,
    fontWeight: FONTS.weights.extrabold,
    color: COLORS.textOnPrimary,
    marginBottom: SPACING.xs / 2,
  },
  statTitle: {
    fontSize: FONTS.sizes.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: FONTS.weights.medium,
    lineHeight: 16,
  },
  liveSection: {
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.strong,
    marginHorizontal: 2, // For shadow visibility
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs / 2,
    borderRadius: BORDER_RADIUS.full,
    marginRight: SPACING.md,
    ...SHADOWS.light,
  },
  liveIndicator: {
    width: 8,
    height: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 4,
    marginRight: 6,
    // Pulsing animation would be nice here
  },
  liveText: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.5,
  },
  liveTicker: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    fontWeight: FONTS.weights.medium,
    lineHeight: 20,
  },
  newsCard: {
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    ...SHADOWS.medium,
    marginHorizontal: 2, // For shadow visibility
  },
  urgentBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs / 2,
    borderRadius: BORDER_RADIUS.full,
    marginBottom: SPACING.sm,
  },
  urgentText: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.5,
  },
  newsTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
    lineHeight: 22,
  },
  newsSummary: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    lineHeight: 18,
  },
  newsTime: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    fontWeight: FONTS.weights.medium,
  },
  eventCard: {
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.medium,
    marginHorizontal: 2, // For shadow visibility
  },
  eventDate: {
    marginRight: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  eventDateBadge: {
    width: 56,
    height: 64,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  eventDay: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    lineHeight: 28,
  },
  eventMonth: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.semibold,
    textTransform: 'uppercase',
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs / 2,
    lineHeight: 20,
  },
  eventTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: FONTS.weights.semibold,
    marginBottom: SPACING.xs / 2,
  },
  eventLocation: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  actionButton: {
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    alignItems: 'center',
    width: (width - SPACING.lg * 2 - SPACING.md) / 2,
    ...SHADOWS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  actionText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: FONTS.weights.semibold,
    marginTop: SPACING.xs,
    textAlign: 'center',
    lineHeight: 18,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 120, // Position below header
    paddingRight: SPACING.lg,
  },
  menuModal: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    minWidth: 250,
    ...SHADOWS.strong,
    overflow: 'hidden',
  },
  menuItem: {
    padding: 0,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  profileInitial: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  menuDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.lg,
  },
  logoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  logoutText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.error,
    fontWeight: FONTS.weights.medium,
  },
  // Activity Timeline Styles
  activityTimeline: {
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    ...SHADOWS.medium,
    marginHorizontal: 2,
  },
  activityItem: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
  },
  timelineConnector: {
    alignItems: 'center',
    marginRight: SPACING.md,
    width: 32,
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginTop: 4,
    marginBottom: -SPACING.md,
  },
  activityContent: {
    flex: 1,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  activityTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
    marginBottom: 2,
  },
  activityDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  activityTime: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    fontWeight: FONTS.weights.medium,
  },
});