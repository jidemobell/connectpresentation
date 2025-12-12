import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS } from '../constants';

const { width } = Dimensions.get('window');

// Mock election data
const currentElections = [
  {
    id: 1,
    title: 'Lagos State LGA Elections 2024',
    type: 'Local Government',
    status: 'ongoing',
    progress: 67,
    totalVoters: 2500000,
    votesCountered: 1675000,
    apcVotes: 1120250,
    apcPercentage: 66.9,
    lastUpdate: '15 minutes ago',
    results: [
      { candidate: 'APC Coalition', votes: 1120250, percentage: 66.9, party: 'APC', isLeading: true },
      { candidate: 'PDP Coalition', votes: 334500, percentage: 20.0, party: 'PDP', isLeading: false },
      { candidate: 'LP Coalition', votes: 167500, percentage: 10.0, party: 'LP', isLeading: false },
      { candidate: 'Others', votes: 52750, percentage: 3.1, party: 'Others', isLeading: false },
    ]
  },
  {
    id: 2,
    title: 'Kaduna State Bye-Election',
    type: 'House of Representatives',
    status: 'ongoing',
    progress: 89,
    totalVoters: 180000,
    votesCountered: 160200,
    apcVotes: 89712,
    apcPercentage: 56.0,
    lastUpdate: '8 minutes ago',
    results: [
      { candidate: 'Aminu Sani (APC)', votes: 89712, percentage: 56.0, party: 'APC', isLeading: true },
      { candidate: 'Ibrahim Musa (PDP)', votes: 48054, percentage: 30.0, party: 'PDP', isLeading: false },
      { candidate: 'Fatima Ahmed (NNPP)', votes: 16020, percentage: 10.0, party: 'NNPP', isLeading: false },
      { candidate: 'Others', votes: 6414, percentage: 4.0, party: 'Others', isLeading: false },
    ]
  }
];

const upcomingElections = [
  {
    id: 3,
    title: 'FCT Area Council Elections',
    date: '2024-02-15',
    type: 'Local Government',
    locations: ['Abuja Municipal', 'Gwagwalada', 'Kuje', 'Bwari', 'Kwali', 'Abaji'],
  },
  {
    id: 4,
    title: 'Osun State Gubernatorial Bye-Election',
    date: '2024-03-20',
    type: 'Governorship',
    locations: ['Osun Central Senatorial District'],
  }
];

export default function ElectionsScreen() {
  const [animatedValues] = useState(
    currentElections.map(() => new Animated.Value(0))
  );

  useEffect(() => {
    // Animate progress bars
    animatedValues.forEach((animatedValue, index) => {
      Animated.timing(animatedValue, {
        toValue: currentElections[index].progress,
        duration: 2000,
        useNativeDriver: false,
      }).start();
    });
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing': return COLORS.accent;
      case 'concluded': return COLORS.primary;
      case 'upcoming': return COLORS.warning;
      default: return COLORS.textSecondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ongoing': return 'radio-button-on';
      case 'concluded': return 'checkmark-circle';
      case 'upcoming': return 'time';
      default: return 'help-circle';
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.gradients.background[0], COLORS.gradients.background[1]]}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        {/* Live Elections Header */}
        <View style={styles.liveHeader}>
        <View style={styles.liveIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE ELECTIONS</Text>
        </View>
        <Text style={styles.lastUpdated}>Last updated: 2 minutes ago</Text>
      </View>

      {/* Current Elections */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Elections</Text>
        {currentElections.map((election, index) => (
          <View key={election.id} style={styles.electionCard}>
            {/* Election Header */}
            <View style={styles.electionHeader}>
              <View style={styles.electionTitleContainer}>
                <Text style={styles.electionTitle}>{election.title}</Text>
                <View style={styles.electionMeta}>
                  <Ionicons 
                    name={getStatusIcon(election.status)} 
                    size={16} 
                    color={getStatusColor(election.status)} 
                  />
                  <Text style={[styles.electionStatus, { color: getStatusColor(election.status) }]}>
                    {election.status.toUpperCase()}
                  </Text>
                  <Text style={styles.electionType}>• {election.type}</Text>
                </View>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressText}>Votes Counted</Text>
                <Text style={styles.progressPercentage}>{election.progress}%</Text>
              </View>
              <View style={styles.progressBar}>
                <Animated.View 
                  style={[
                    styles.progressFill,
                    {
                      width: animatedValues[index].interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0%', '100%'],
                        extrapolate: 'clamp',
                      })
                    }
                  ]} 
                />
              </View>
              <Text style={styles.progressSubtext}>
                {election.votesCountered.toLocaleString()} of {election.totalVoters.toLocaleString()} votes
              </Text>
            </View>

            {/* APC Performance Highlight */}
            <View style={styles.apcHighlight}>
              <View style={styles.apcStats}>
                <Text style={styles.apcLabel}>APC Performance</Text>
                <Text style={styles.apcPercentage}>{election.apcPercentage}%</Text>
              </View>
              <Text style={styles.apcVotes}>
                {election.apcVotes.toLocaleString()} votes
              </Text>
            </View>

            {/* Results Preview */}
            <View style={styles.resultsContainer}>
              <Text style={styles.resultsTitle}>Leading Results</Text>
              {election.results.slice(0, 3).map((result, resultIndex) => (
                <View key={resultIndex} style={styles.resultRow}>
                  <View style={styles.candidateInfo}>
                    <Text style={[
                      styles.candidateName,
                      result.isLeading && styles.leadingCandidate
                    ]}>
                      {result.candidate}
                    </Text>
                    <Text style={styles.partyName}>({result.party})</Text>
                  </View>
                  <View style={styles.voteInfo}>
                    <Text style={[
                      styles.votePercentage,
                      result.isLeading && styles.leadingVote
                    ]}>
                      {result.percentage}%
                    </Text>
                    <Text style={styles.voteCount}>
                      {result.votes.toLocaleString()}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Last Update */}
            <Text style={styles.lastUpdate}>Last updated: {election.lastUpdate}</Text>
          </View>
        ))}
      </View>

      {/* Upcoming Elections */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Elections</Text>
        {upcomingElections.map((election) => (
          <TouchableOpacity key={election.id} style={styles.upcomingCard}>
            <View style={styles.upcomingHeader}>
              <View style={styles.upcomingIcon}>
                <Ionicons name="calendar" size={24} color={COLORS.warning} />
              </View>
              <View style={styles.upcomingInfo}>
                <Text style={styles.upcomingTitle}>{election.title}</Text>
                <Text style={styles.upcomingDate}>
                  {new Date(election.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </Text>
                <Text style={styles.upcomingType}>{election.type}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={COLORS.textSecondary} />
            </View>
            <View style={styles.locationContainer}>
              <Ionicons name="location" size={16} color={COLORS.textSecondary} />
              <Text style={styles.locationText}>
                {election.locations.join(', ')}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Election Archive */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.archiveButton}>
          <Ionicons name="archive" size={24} color={COLORS.primary} />
          <Text style={styles.archiveText}>View Election Archive</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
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
  liveHeader: {
    backgroundColor: COLORS.accent,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveDot: {
    width: 8,
    height: 8,
    backgroundColor: COLORS.background,
    borderRadius: 4,
    marginRight: 8,
  },
  liveText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
  },
  lastUpdated: {
    color: COLORS.background,
    fontSize: FONTS.sizes.sm,
    marginTop: 4,
    opacity: 0.9,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  electionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    elevation: 2,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  electionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.lg,
  },
  electionTitleContainer: {
    flex: 1,
  },
  electionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  electionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  electionStatus: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    marginLeft: 4,
  },
  electionType: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  progressContainer: {
    marginBottom: SPACING.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  progressText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  progressPercentage: {
    fontSize: FONTS.sizes.md,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  progressSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  apcHighlight: {
    backgroundColor: COLORS.primaryLight + '20',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  apcStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  apcLabel: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  apcPercentage: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  apcVotes: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  resultsContainer: {
    marginBottom: SPACING.md,
  },
  resultsTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  candidateInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  candidateName: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: '500',
  },
  leadingCandidate: {
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  partyName: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  voteInfo: {
    alignItems: 'flex-end',
  },
  votePercentage: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  leadingVote: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  voteCount: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },
  lastUpdate: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    fontStyle: 'italic',
  },
  upcomingCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  upcomingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  upcomingIcon: {
    marginRight: SPACING.md,
  },
  upcomingInfo: {
    flex: 1,
  },
  upcomingTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 2,
  },
  upcomingDate: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.warning,
    fontWeight: '600',
    marginBottom: 2,
  },
  upcomingType: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
    flex: 1,
  },
  archiveButton: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  archiveText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.primary,
    marginLeft: SPACING.sm,
    marginRight: SPACING.sm,
  },
});