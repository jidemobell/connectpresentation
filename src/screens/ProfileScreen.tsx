import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS } from '../constants';

// Mock user data
const userData = {
  id: '12345',
  firstName: 'Adebayo',
  lastName: 'Johnson',
  email: 'adebayo.johnson@email.com',
  phoneNumber: '+234 801 234 5678',
  membershipId: 'APC-LG-001234',
  profileImage: null,
  isVerified: true,
  joinDate: '2021-03-15',
  location: {
    state: 'Lagos',
    lga: 'Ikeja',
    ward: 'Ward 01 - Ikeja North',
    pollingUnit: 'PU 023'
  },
  role: 'ward_executive',
  engagementScore: 875,
  achievements: [
    {
      id: 1,
      title: 'Community Champion',
      description: 'Organized 5 successful volunteer drives',
      icon: 'trophy',
      dateEarned: '2023-12-01',
      points: 500
    },
    {
      id: 2,
      title: 'Perfect Attendance',
      description: 'Attended all ward meetings this year',
      icon: 'calendar',
      dateEarned: '2023-11-15',
      points: 300
    },
    {
      id: 3,
      title: 'Digital Ambassador',
      description: 'Completed digital campaign training',
      icon: 'phone-portrait',
      dateEarned: '2023-10-20',
      points: 200
    }
  ],
  stats: {
    eventsAttended: 24,
    volunteerHours: 48,
    referrals: 8,
    duesStatus: 'current'
  }
};

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationSharingEnabled, setLocationSharingEnabled] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const getEngagementLevel = (score: number) => {
    if (score >= 800) return { level: 'Champion', color: COLORS.gold };
    if (score >= 600) return { level: 'Active', color: COLORS.primary };
    if (score >= 400) return { level: 'Regular', color: COLORS.accent };
    return { level: 'New Member', color: COLORS.textSecondary };
  };

  const engagement = getEngagementLevel(userData.engagementScore);

  return (
    <LinearGradient
      colors={[COLORS.gradients.background[0], COLORS.gradients.background[1]]}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        {/* Profile Header */}
        <View style={styles.headerSection}>
        <View style={styles.profileImageContainer}>
          {userData.profileImage ? (
            <Image source={{ uri: userData.profileImage }} style={styles.profileImage} />
          ) : (
            <View style={styles.profileImagePlaceholder}>
              <Ionicons name="person" size={48} color={COLORS.textSecondary} />
            </View>
          )}
          <TouchableOpacity style={styles.cameraButton}>
            <Ionicons name="camera" size={16} color={COLORS.background} />
          </TouchableOpacity>
        </View>

        <View style={styles.profileInfo}>
          <View style={styles.nameContainer}>
            <Text style={styles.profileName}>
              {userData.firstName} {userData.lastName}
            </Text>
            {userData.isVerified && (
              <Ionicons name="checkmark-circle" size={20} color={COLORS.accent} />
            )}
          </View>
          <Text style={styles.membershipId}>ID: {userData.membershipId}</Text>
          <Text style={styles.memberRole}>
            {userData.role.replace('_', ' ').toUpperCase()} • {userData.location.ward}
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Ionicons 
            name={isEditing ? "checkmark" : "pencil"} 
            size={20} 
            color={COLORS.primary} 
          />
        </TouchableOpacity>
      </View>

      {/* Engagement Score */}
      <View style={styles.section}>
        <View style={[styles.engagementCard, { borderLeftColor: engagement.color }]}>
          <View style={styles.engagementHeader}>
            <Text style={styles.engagementTitle}>Member Engagement</Text>
            <View style={[styles.engagementBadge, { backgroundColor: engagement.color }]}>
              <Text style={styles.engagementLevel}>{engagement.level}</Text>
            </View>
          </View>
          <Text style={[styles.engagementScore, { color: engagement.color }]}>
            {userData.engagementScore}
          </Text>
          <Text style={styles.engagementSubtext}>Engagement Points</Text>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activity Overview</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="calendar" size={24} color={COLORS.primary} />
            <Text style={styles.statValue}>{userData.stats.eventsAttended}</Text>
            <Text style={styles.statLabel}>Events Attended</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={24} color={COLORS.secondary} />
            <Text style={styles.statValue}>{userData.stats.volunteerHours}</Text>
            <Text style={styles.statLabel}>Volunteer Hours</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="people" size={24} color={COLORS.accent} />
            <Text style={styles.statValue}>{userData.stats.referrals}</Text>
            <Text style={styles.statLabel}>Referrals</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons 
              name="card" 
              size={24} 
              color={userData.stats.duesStatus === 'current' ? COLORS.accent : COLORS.error} 
            />
            <Text style={[
              styles.statValue,
              { color: userData.stats.duesStatus === 'current' ? COLORS.accent : COLORS.error }
            ]}>
              {userData.stats.duesStatus === 'current' ? '✓' : '!'}
            </Text>
            <Text style={styles.statLabel}>Dues Status</Text>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Achievements</Text>
        {userData.achievements.map((achievement) => (
          <View key={achievement.id} style={styles.achievementCard}>
            <View style={styles.achievementIcon}>
              <Ionicons name={achievement.icon as any} size={24} color={COLORS.gold} />
            </View>
            <View style={styles.achievementInfo}>
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
              <Text style={styles.achievementDescription}>{achievement.description}</Text>
              <Text style={styles.achievementDate}>
                Earned {new Date(achievement.dateEarned).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.achievementPoints}>
              <Text style={styles.pointsText}>+{achievement.points}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.contactCard}>
          <View style={styles.contactItem}>
            <Ionicons name="mail" size={20} color={COLORS.textSecondary} />
            <TextInput
              style={[styles.contactText, isEditing && styles.editableInput]}
              value={userData.email}
              editable={isEditing}
            />
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="call" size={20} color={COLORS.textSecondary} />
            <TextInput
              style={[styles.contactText, isEditing && styles.editableInput]}
              value={userData.phoneNumber}
              editable={isEditing}
            />
          </View>
        </View>
      </View>

      {/* Location Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Political Location</Text>
        <View style={styles.locationCard}>
          <View style={styles.locationItem}>
            <Ionicons name="location" size={16} color={COLORS.textSecondary} />
            <Text style={styles.locationLabel}>State:</Text>
            <Text style={styles.locationValue}>{userData.location.state}</Text>
          </View>
          <View style={styles.locationItem}>
            <Ionicons name="business" size={16} color={COLORS.textSecondary} />
            <Text style={styles.locationLabel}>LGA:</Text>
            <Text style={styles.locationValue}>{userData.location.lga}</Text>
          </View>
          <View style={styles.locationItem}>
            <Ionicons name="people" size={16} color={COLORS.textSecondary} />
            <Text style={styles.locationLabel}>Ward:</Text>
            <Text style={styles.locationValue}>{userData.location.ward}</Text>
          </View>
          <View style={styles.locationItem}>
            <Ionicons name="pin" size={16} color={COLORS.textSecondary} />
            <Text style={styles.locationLabel}>Polling Unit:</Text>
            <Text style={styles.locationValue}>{userData.location.pollingUnit}</Text>
          </View>
        </View>
      </View>

      {/* Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingsCard}>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications" size={20} color={COLORS.textSecondary} />
              <Text style={styles.settingLabel}>Push Notifications</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={(value: boolean) => setNotificationsEnabled(value)}
              trackColor={{ false: '#E2E8F0', true: '#FF8A5C' }}
              thumbColor={notificationsEnabled ? '#FF6B35' : '#94A3B8'}
            />
          </View>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="location" size={20} color={COLORS.textSecondary} />
              <Text style={styles.settingLabel}>Location Sharing</Text>
            </View>
            <Switch
              value={locationSharingEnabled}
              onValueChange={(value: boolean) => setLocationSharingEnabled(value)}
              trackColor={{ false: '#E2E8F0', true: '#FF8A5C' }}
              thumbColor={locationSharingEnabled ? '#FF6B35' : '#94A3B8'}
            />
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="card" size={20} color={COLORS.background} />
          <Text style={styles.actionButtonText}>Pay Membership Dues</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
          <Ionicons name="share" size={20} color={COLORS.primary} />
          <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>
            Invite Friends
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.dangerButton]}>
          <Ionicons name="log-out" size={20} color={COLORS.background} />
          <Text style={styles.actionButtonText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  headerSection: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImageContainer: {
    position: 'relative',
    marginRight: SPACING.lg,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  profileName: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginRight: SPACING.xs,
  },
  membershipId: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  memberRole: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  editButton: {
    padding: SPACING.sm,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  engagementCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    borderLeftWidth: 4,
  },
  engagementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  engagementTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  engagementBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  engagementLevel: {
    fontSize: FONTS.sizes.xs,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  engagementScore: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  engagementSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    alignItems: 'center',
    width: '48%',
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  statLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  achievementCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gold + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  achievementDate: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
  },
  achievementPoints: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pointsText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  contactCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  contactText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    marginLeft: SPACING.md,
    flex: 1,
  },
  editableInput: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  locationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  locationLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
    width: 100,
  },
  locationValue: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: '600',
    flex: 1,
  },
  settingsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    marginLeft: SPACING.md,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  actionButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.background,
    marginLeft: SPACING.sm,
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: {
    color: COLORS.primary,
  },
  dangerButton: {
    backgroundColor: COLORS.error,
  },
});