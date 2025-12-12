import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, SHADOWS, BORDER_RADIUS } from '../constants';
import { VolunteerOpportunity } from '../types';

interface VolunteerEngagementHubProps {
  visible: boolean;
  onClose: () => void;
}

// Mock volunteer opportunities data
const volunteerOpportunities: VolunteerOpportunity[] = [
  {
    id: '1',
    title: 'Voter Education Drive - Ikeja',
    description: 'Help educate voters about the democratic process and encourage PVC registration.',
    location: {
      country: 'Nigeria',
      state: 'Lagos',
      lga: 'Ikeja',
      ward: 'Ward 01'
    },
    date: new Date('2024-01-20T09:00:00Z'),
    duration: '4 hours',
    volunteersNeeded: 20,
    volunteersRegistered: 12,
    category: 'voter_education',
    requirements: ['Good communication skills', 'Basic understanding of electoral process'],
    benefits: ['Community service certificate', '50 engagement points', 'Training provided']
  },
  {
    id: '2',
    title: 'Campaign Material Distribution',
    description: 'Distribute campaign materials and engage with community members.',
    location: {
      country: 'Nigeria',
      state: 'Lagos',
      lga: 'Alimosho',
      ward: 'Ward 05'
    },
    date: new Date('2024-01-18T08:00:00Z'),
    duration: '6 hours',
    volunteersNeeded: 15,
    volunteersRegistered: 8,
    category: 'campaign_support',
    requirements: ['Physical fitness for walking', 'Friendly demeanor'],
    benefits: ['Transportation allowance', '75 engagement points', 'Lunch provided']
  },
  {
    id: '3',
    title: 'Digital Campaign Training Workshop',
    description: 'Learn and teach modern digital campaign strategies and social media engagement.',
    location: {
      country: 'Nigeria',
      state: 'Lagos',
      lga: 'Victoria Island',
      ward: 'Ward 02'
    },
    date: new Date('2024-01-22T14:00:00Z'),
    duration: '3 hours',
    volunteersNeeded: 25,
    volunteersRegistered: 18,
    category: 'digital_engagement',
    requirements: ['Basic computer skills', 'Social media experience'],
    benefits: ['Digital campaign certificate', '100 engagement points', 'Networking opportunity']
  },
  {
    id: '4',
    title: 'Youth Mobilization Event',
    description: 'Organize and participate in youth-focused political engagement activities.',
    location: {
      country: 'Nigeria',
      state: 'Lagos',
      lga: 'Surulere',
      ward: 'Ward 03'
    },
    date: new Date('2024-01-25T16:00:00Z'),
    duration: '5 hours',
    volunteersNeeded: 30,
    volunteersRegistered: 22,
    category: 'youth_mobilization',
    requirements: ['Age 18-35', 'Passion for youth engagement'],
    benefits: ['Youth leader recognition', '120 engagement points', 'Mentorship opportunity']
  }
];

const achievementLevels = [
  { title: 'Community Volunteer', hours: 5, points: 150, icon: 'hand-left', color: COLORS.bronze },
  { title: 'Active Contributor', hours: 15, points: 400, icon: 'star', color: COLORS.silver },
  { title: 'Community Champion', hours: 30, points: 800, icon: 'trophy', color: COLORS.gold },
  { title: 'Movement Leader', hours: 50, points: 1500, icon: 'ribbon', color: COLORS.primary }
];

export default function VolunteerEngagementHub({ visible, onClose }: VolunteerEngagementHubProps) {
  const [activeTab, setActiveTab] = useState('opportunities');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [userVolunteerHours] = useState(22); // Mock user data
  
  const categories = [
    { key: 'all', label: 'All', icon: 'apps' },
    { key: 'voter_education', label: 'Voter Education', icon: 'school' },
    { key: 'campaign_support', label: 'Campaign', icon: 'megaphone' },
    { key: 'digital_engagement', label: 'Digital', icon: 'phone-portrait' },
    { key: 'youth_mobilization', label: 'Youth', icon: 'people' },
    { key: 'community_outreach', label: 'Community', icon: 'heart' }
  ];

  const filteredOpportunities = volunteerOpportunities.filter(opportunity => {
    const matchesSearch = opportunity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opportunity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || opportunity.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCurrentLevel = () => {
    for (let i = achievementLevels.length - 1; i >= 0; i--) {
      if (userVolunteerHours >= achievementLevels[i].hours) {
        return achievementLevels[i];
      }
    }
    return achievementLevels[0];
  };

  const getNextLevel = () => {
    const current = getCurrentLevel();
    const currentIndex = achievementLevels.indexOf(current);
    return currentIndex < achievementLevels.length - 1 ? achievementLevels[currentIndex + 1] : null;
  };

  const handleVolunteerRegister = (opportunityId: string) => {
    Alert.alert(
      'Register for Volunteer Opportunity',
      'Are you sure you want to register for this volunteer opportunity?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Register', 
          onPress: () => {
            Alert.alert('Success!', 'You have been registered for this volunteer opportunity. Check your notifications for updates.');
          }
        }
      ]
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'voter_education': return COLORS.primary;
      case 'campaign_support': return COLORS.secondary;
      case 'digital_engagement': return COLORS.accent;
      case 'youth_mobilization': return COLORS.warning;
      case 'community_outreach': return COLORS.error;
      default: return COLORS.textSecondary;
    }
  };

  const renderOpportunityCard = (opportunity: VolunteerOpportunity) => (
    <View key={opportunity.id} style={styles.opportunityCard}>
      <View style={styles.cardHeader}>
        <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(opportunity.category) }]}>
          <Text style={styles.categoryText}>
            {categories.find(c => c.key === opportunity.category)?.label}
          </Text>
        </View>
        <Text style={styles.duration}>{opportunity.duration}</Text>
      </View>

      <Text style={styles.opportunityTitle}>{opportunity.title}</Text>
      <Text style={styles.opportunityDescription}>{opportunity.description}</Text>

      <View style={styles.opportunityDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar" size={16} color={COLORS.textSecondary} />
          <Text style={styles.detailText}>{formatDate(opportunity.date)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="location" size={16} color={COLORS.textSecondary} />
          <Text style={styles.detailText}>
            {opportunity.location.ward}, {opportunity.location.lga}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="people" size={16} color={COLORS.textSecondary} />
          <Text style={styles.detailText}>
            {opportunity.volunteersRegistered}/{opportunity.volunteersNeeded} volunteers
          </Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill,
            { 
              width: `${(opportunity.volunteersRegistered / opportunity.volunteersNeeded) * 100}%`,
              backgroundColor: getCategoryColor(opportunity.category)
            }
          ]} />
        </View>
        <Text style={styles.progressText}>
          {Math.round((opportunity.volunteersRegistered / opportunity.volunteersNeeded) * 100)}% filled
        </Text>
      </View>

      <TouchableOpacity 
        style={[styles.volunteerButton, { backgroundColor: getCategoryColor(opportunity.category) }]}
        onPress={() => handleVolunteerRegister(opportunity.id)}
      >
        <Ionicons name="hand-left" size={20} color={COLORS.background} />
        <Text style={styles.volunteerButtonText}>Volunteer Now</Text>
      </TouchableOpacity>
    </View>
  );

  const renderProgressTab = () => {
    const currentLevel = getCurrentLevel();
    const nextLevel = getNextLevel();
    const progressToNext = nextLevel ? (userVolunteerHours / nextLevel.hours) * 100 : 100;

    return (
      <View style={styles.progressTab}>
        <View style={styles.currentLevelCard}>
          <View style={[styles.levelIcon, { backgroundColor: currentLevel.color }]}>
            <Ionicons name={currentLevel.icon as any} size={32} color={COLORS.background} />
          </View>
          <View style={styles.levelInfo}>
            <Text style={styles.levelTitle}>{currentLevel.title}</Text>
            <Text style={styles.levelHours}>{userVolunteerHours} volunteer hours</Text>
            <Text style={styles.levelPoints}>{currentLevel.points} engagement points</Text>
          </View>
        </View>

        {nextLevel && (
          <View style={styles.nextLevelSection}>
            <Text style={styles.nextLevelTitle}>Next Level: {nextLevel.title}</Text>
            <Text style={styles.nextLevelRequirement}>
              {nextLevel.hours - userVolunteerHours} more hours needed
            </Text>
            <View style={styles.progressBarContainer}>
              <View style={styles.levelProgressBar}>
                <View style={[styles.levelProgressFill, { width: `${progressToNext}%` }]} />
              </View>
              <Text style={styles.progressPercentage}>{Math.round(progressToNext)}%</Text>
            </View>
          </View>
        )}

        <View style={styles.achievementsList}>
          <Text style={styles.achievementsTitle}>Achievement Levels</Text>
          {achievementLevels.map((level, index) => (
            <View key={index} style={[
              styles.achievementItem,
              userVolunteerHours >= level.hours && styles.achievementCompleted
            ]}>
              <Ionicons 
                name={level.icon as any} 
                size={24} 
                color={userVolunteerHours >= level.hours ? level.color : COLORS.textLight} 
              />
              <View style={styles.achievementInfo}>
                <Text style={[
                  styles.achievementTitle,
                  userVolunteerHours >= level.hours && styles.achievementTitleCompleted
                ]}>
                  {level.title}
                </Text>
                <Text style={styles.achievementRequirement}>
                  {level.hours} hours • {level.points} points
                </Text>
              </View>
              {userVolunteerHours >= level.hours && (
                <Ionicons name="checkmark-circle" size={24} color={COLORS.accent} />
              )}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.background} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Volunteer Hub</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications" size={24} color={COLORS.background} />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'opportunities' && styles.activeTab]}
            onPress={() => setActiveTab('opportunities')}
          >
            <Text style={[styles.tabText, activeTab === 'opportunities' && styles.activeTabText]}>
              Opportunities
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'progress' && styles.activeTab]}
            onPress={() => setActiveTab('progress')}
          >
            <Text style={[styles.tabText, activeTab === 'progress' && styles.activeTabText]}>
              My Progress
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'opportunities' ? (
          <>
            {/* Search and Filter */}
            <View style={styles.searchSection}>
              <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={COLORS.textSecondary} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search volunteer opportunities..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholderTextColor={COLORS.textSecondary}
                />
              </View>
            </View>

            {/* Category Filter */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.categoryContainer}
              contentContainerStyle={styles.categoryContent}
            >
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.key}
                  style={[
                    styles.categoryButton,
                    selectedCategory === category.key && styles.activeCategoryButton
                  ]}
                  onPress={() => setSelectedCategory(category.key)}
                >
                  <Ionicons 
                    name={category.icon as any} 
                    size={16} 
                    color={selectedCategory === category.key ? COLORS.background : COLORS.textSecondary} 
                  />
                  <Text style={[
                    styles.categoryButtonText,
                    selectedCategory === category.key && styles.activeCategoryButtonText
                  ]}>
                    {category.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Opportunities List */}
            <ScrollView style={styles.opportunitiesList}>
              {filteredOpportunities.map(renderOpportunityCard)}
            </ScrollView>
          </>
        ) : (
          <ScrollView style={styles.progressContainer}>
            {renderProgressTab()}
          </ScrollView>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 60,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...SHADOWS.strong,
  },
  closeButton: {
    padding: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: BORDER_RADIUS.full,
  },
  headerTitle: {
    fontSize: FONTS.sizes.hero,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
    letterSpacing: 0.5,
  },
  notificationButton: {
    padding: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: BORDER_RADIUS.full,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    ...SHADOWS.light,
    marginBottom: SPACING.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.primary,
    backgroundColor: 'rgba(255, 107, 53, 0.05)',
  },
  tabText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  searchSection: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.md,
    paddingLeft: SPACING.sm,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
  categoryContainer: {
    maxHeight: 50,
  },
  categoryContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    marginRight: SPACING.sm,
  },
  activeCategoryButton: {
    backgroundColor: COLORS.primary,
  },
  categoryButtonText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
    fontWeight: '600',
  },
  activeCategoryButtonText: {
    color: COLORS.background,
  },
  opportunitiesList: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  opportunityCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  categoryBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  duration: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  opportunityTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  opportunityDescription: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  opportunityDetails: {
    marginBottom: SPACING.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  detailText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    marginLeft: SPACING.xs,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    marginRight: SPACING.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  volunteerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderRadius: 12,
  },
  volunteerButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: 'bold',
    color: COLORS.background,
    marginLeft: SPACING.sm,
  },
  progressTab: {
    padding: SPACING.lg,
  },
  currentLevelCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  levelIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.lg,
  },
  levelInfo: {
    flex: 1,
  },
  levelTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  levelHours: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  levelPoints: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  nextLevelSection: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  nextLevelTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  nextLevelRequirement: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    marginRight: SPACING.sm,
  },
  levelProgressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  progressPercentage: {
    fontSize: FONTS.sizes.sm,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  achievementsList: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
  },
  achievementsTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  achievementCompleted: {
    opacity: 1,
  },
  achievementInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  achievementTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.textLight,
  },
  achievementTitleCompleted: {
    color: COLORS.text,
  },
  achievementRequirement: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
});