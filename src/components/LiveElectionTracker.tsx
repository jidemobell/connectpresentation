import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
  Animated,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, SHADOWS, BORDER_RADIUS } from '../constants';

const { width } = Dimensions.get('window');

interface LiveElectionTrackerProps {
  visible: boolean;
  onClose: () => void;
}

// Multiple ongoing elections
const ongoingElections = [
  {
    id: 1,
    title: 'Lagos LGA Elections',
    shortTitle: 'Lagos LGA',
    date: 'Dec 12, 2025',
    totalPollingUnits: 8994,
    reportedUnits: 6745,
    leadingParty: 'APC',
    leadPercent: 68.2,
    results: [
      { party: 'APC', votes: 1850420, percentage: 68.2, trend: '+2.1' },
      { party: 'PDP', votes: 542870, percentage: 20.0, trend: '-1.2' },
      { party: 'LP', votes: 217148, percentage: 8.0, trend: '+0.5' },
      { party: 'NNPP', votes: 108574, percentage: 4.0, trend: '-0.3' },
    ],
    liveUpdates: [
      { id: 1, time: '2 min ago', message: 'Eti-Osa LGA: APC maintains strong lead with 72%', type: 'result', isVerified: true },
      { id: 2, time: '5 min ago', message: 'High voter turnout in Alimosho LGA - 89%', type: 'turnout', isVerified: true },
      { id: 3, time: '8 min ago', message: 'Ikeja results: APC 15,420 | PDP 4,890', type: 'result', isVerified: true },
    ],
    lgaResults: [
      { name: 'Alimosho', units: 520, reported: 485, apcPercent: 72, status: 'leading' },
      { name: 'Ikeja', units: 312, reported: 298, apcPercent: 68, status: 'leading' },
      { name: 'Eti-Osa', units: 289, reported: 276, apcPercent: 75, status: 'leading' },
      { name: 'Surulere', units: 356, reported: 320, apcPercent: 64, status: 'leading' },
      { name: 'Lagos Island', units: 198, reported: 190, apcPercent: 58, status: 'competitive' },
      { name: 'Kosofe', units: 445, reported: 401, apcPercent: 71, status: 'leading' },
      { name: 'Mushin', units: 378, reported: 356, apcPercent: 66, status: 'leading' },
      { name: 'Oshodi-Isolo', units: 412, reported: 380, apcPercent: 69, status: 'leading' },
      { name: 'Lagos Mainland', units: 312, reported: 245, apcPercent: 62, status: 'competitive' },
      { name: 'Apapa', units: 234, reported: 220, apcPercent: 70, status: 'leading' },
    ],
  },
  {
    id: 2,
    title: 'Kano State By-Election',
    shortTitle: 'Kano By-Election',
    date: 'Dec 12, 2025',
    totalPollingUnits: 4521,
    reportedUnits: 2890,
    leadingParty: 'NNPP',
    leadPercent: 52.1,
    results: [
      { party: 'NNPP', votes: 456720, percentage: 52.1, trend: '+1.5' },
      { party: 'APC', votes: 342150, percentage: 39.0, trend: '-0.8' },
      { party: 'PDP', votes: 65890, percentage: 7.5, trend: '+0.2' },
      { party: 'LP', votes: 12280, percentage: 1.4, trend: '-0.1' },
    ],
    liveUpdates: [
      { id: 1, time: '3 min ago', message: 'NNPP extends lead in Kano Municipal', type: 'result', isVerified: true },
      { id: 2, time: '7 min ago', message: 'APC gaining ground in Gwale LGA', type: 'result', isVerified: true },
      { id: 3, time: '12 min ago', message: '64% voter turnout recorded so far', type: 'turnout', isVerified: true },
    ],
    lgaResults: [
      { name: 'Kano Municipal', units: 380, reported: 290, apcPercent: 42, status: 'trailing' },
      { name: 'Fagge', units: 245, reported: 198, apcPercent: 38, status: 'trailing' },
      { name: 'Dala', units: 312, reported: 256, apcPercent: 41, status: 'trailing' },
      { name: 'Gwale', units: 289, reported: 234, apcPercent: 44, status: 'competitive' },
      { name: 'Tarauni', units: 198, reported: 167, apcPercent: 36, status: 'trailing' },
    ],
  },
  {
    id: 3,
    title: 'Ondo Governorship',
    shortTitle: 'Ondo Gov',
    date: 'Dec 12, 2025',
    totalPollingUnits: 3009,
    reportedUnits: 1845,
    leadingParty: 'APC',
    leadPercent: 58.7,
    results: [
      { party: 'APC', votes: 289450, percentage: 58.7, trend: '+3.2' },
      { party: 'PDP', votes: 178920, percentage: 36.3, trend: '-2.1' },
      { party: 'LP', votes: 19650, percentage: 4.0, trend: '-0.5' },
      { party: 'NNPP', votes: 4930, percentage: 1.0, trend: '-0.1' },
    ],
    liveUpdates: [
      { id: 1, time: '1 min ago', message: 'APC widens lead in Akure South', type: 'result', isVerified: true },
      { id: 2, time: '6 min ago', message: 'PDP challenging in Ondo East LGA', type: 'result', isVerified: true },
      { id: 3, time: '10 min ago', message: 'Peaceful voting reported across state', type: 'announcement', isVerified: true },
    ],
    lgaResults: [
      { name: 'Akure South', units: 256, reported: 198, apcPercent: 62, status: 'leading' },
      { name: 'Akure North', units: 189, reported: 145, apcPercent: 65, status: 'leading' },
      { name: 'Ondo West', units: 234, reported: 178, apcPercent: 58, status: 'leading' },
      { name: 'Ondo East', units: 198, reported: 156, apcPercent: 54, status: 'competitive' },
      { name: 'Idanre', units: 178, reported: 134, apcPercent: 61, status: 'leading' },
    ],
  },
];

export default function LiveElectionTracker({ visible, onClose }: LiveElectionTrackerProps) {
  const [selectedElectionId, setSelectedElectionId] = useState(1);
  const [showElectionPicker, setShowElectionPicker] = useState(false);
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [activeTab, setActiveTab] = useState<'results' | 'map' | 'submit'>('results');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  
  const currentElection = ongoingElections.find(e => e.id === selectedElectionId) || ongoingElections[0];
  
  // Animation for pulse effect
  const pulseAnim = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.4, duration: 600, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  useEffect(() => {
    if (!visible || !autoUpdate) return;

    const interval = setInterval(() => {
      setLastUpdate(new Date());
      // Simulate real-time updates
      // In a real app, this would fetch from API
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [visible, autoUpdate]);

  const getPartyColor = (party: string) => {
    switch (party) {
      case 'APC': return COLORS.primary;
      case 'PDP': return '#E31B23';
      case 'LP': return '#00A651';
      case 'NNPP': return '#FF6B00';
      default: return COLORS.textSecondary;
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'result': return 'bar-chart';
      case 'turnout': return 'people';
      case 'announcement': return 'megaphone';
      default: return 'information-circle';
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'leading': return COLORS.primary;
      case 'competitive': return COLORS.accent;
      case 'behind': return COLORS.error;
      default: return COLORS.textSecondary;
    }
  };

  const renderResultsTab = () => (
    <>
      {/* Progress Overview */}
      <View style={styles.progressSection}>
        <Text style={styles.sectionTitle}>Reporting Progress</Text>
        <View style={styles.progressCard}>
          <View style={styles.progressStats}>
            <Text style={styles.progressNumber}>
              {formatNumber(currentElection.reportedUnits)}
            </Text>
            <Text style={styles.progressLabel}>Units Reported</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <LinearGradient
                colors={[COLORS.primary, COLORS.primaryLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.progressFill,
                  { width: `${(currentElection.reportedUnits / currentElection.totalPollingUnits) * 100}%` }
                ]}
              />
            </View>
            <Text style={styles.progressPercentage}>
              {Math.round((currentElection.reportedUnits / currentElection.totalPollingUnits) * 100)}%
            </Text>
          </View>
          <Text style={styles.progressSubtext}>
            of {formatNumber(currentElection.totalPollingUnits)} total units
          </Text>
        </View>
      </View>

      {/* Live Results */}
      <View style={styles.resultsSection}>
        <Text style={styles.sectionTitle}>Live Results</Text>
        {currentElection.results.map((result, index) => (
          <View key={index} style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <View style={styles.partyInfo}>
                <View style={[styles.partyDot, { backgroundColor: getPartyColor(result.party) }]} />
                <Text style={styles.partyName}>{result.party}</Text>
              </View>
              <View style={[
                styles.trendBadge,
                { backgroundColor: result.trend.startsWith('+') ? `${COLORS.primary}20` : `${COLORS.error}20` }
              ]}>
                <Ionicons 
                  name={result.trend.startsWith('+') ? "trending-up" : "trending-down"} 
                  size={14} 
                  color={result.trend.startsWith('+') ? COLORS.primary : COLORS.error} 
                />
                <Text style={[
                  styles.trendText,
                  { color: result.trend.startsWith('+') ? COLORS.primary : COLORS.error }
                ]}>
                  {result.trend}%
                </Text>
              </View>
            </View>
            <View style={styles.resultStats}>
              <Text style={styles.voteCount}>{formatNumber(result.votes)} votes</Text>
              <Text style={[styles.votePercentage, { color: getPartyColor(result.party) }]}>{result.percentage}%</Text>
            </View>
            <View style={styles.resultBar}>
              <View style={[
                styles.resultFill,
                { 
                  width: `${result.percentage}%`,
                  backgroundColor: getPartyColor(result.party)
                }
              ]} />
            </View>
          </View>
        ))}
      </View>

      {/* Live Updates Feed */}
      <View style={styles.updatesSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Live Feed</Text>
          <View style={styles.liveFeedBadge}>
            <Animated.View style={[styles.liveDotSmall, { transform: [{ scale: pulseAnim }] }]} />
            <Text style={styles.liveFeedText}>Updating</Text>
          </View>
        </View>
        {currentElection.liveUpdates.map((update) => (
          <View key={update.id} style={styles.updateCard}>
            <View style={styles.updateIconContainer}>
              <Ionicons 
                name={getUpdateIcon(update.type) as any} 
                size={18} 
                color={COLORS.primary} 
              />
            </View>
            <View style={styles.updateContent}>
              <View style={styles.updateHeader}>
                <Text style={styles.updateTime}>{update.time}</Text>
                {update.isVerified && (
                  <View style={styles.verifiedBadge}>
                    <Ionicons name="checkmark-circle" size={14} color={COLORS.primary} />
                    <Text style={styles.verifiedText}>Verified</Text>
                  </View>
                )}
              </View>
              <Text style={styles.updateMessage}>{update.message}</Text>
            </View>
          </View>
        ))}
      </View>
    </>
  );

  const renderMapTab = () => {
    const lgaData = currentElection.lgaResults || [];
    const leadingCount = lgaData.filter(l => l.status === 'leading').length;
    const competitiveCount = lgaData.filter(l => l.status === 'competitive').length;
    const trailingCount = lgaData.filter(l => l.status === 'trailing').length;
    
    return (
    <View style={styles.mapSection}>
      <Text style={styles.sectionTitle}>LGA Breakdown</Text>
      <Text style={styles.mapSubtitle}>Tap any LGA for detailed results</Text>
      
      {/* Summary Cards */}
      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { backgroundColor: `${COLORS.primary}15` }]}>
          <Text style={[styles.summaryNumber, { color: COLORS.primary }]}>{leadingCount}</Text>
          <Text style={styles.summaryLabel}>LGAs Leading</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: `${COLORS.accent}15` }]}>
          <Text style={[styles.summaryNumber, { color: COLORS.accent }]}>{competitiveCount}</Text>
          <Text style={styles.summaryLabel}>Competitive</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: `${COLORS.error}15` }]}>
          <Text style={[styles.summaryNumber, { color: COLORS.error }]}>{trailingCount}</Text>
          <Text style={styles.summaryLabel}>Behind</Text>
        </View>
      </View>

      {/* LGA Grid */}
      <View style={styles.lgaGrid}>
        {lgaData.map((lga, index) => (
          <TouchableOpacity key={index} style={styles.lgaCard}>
            <View style={styles.lgaHeader}>
              <Text style={styles.lgaName} numberOfLines={1}>{lga.name}</Text>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor(lga.status) }]} />
            </View>
            <Text style={[styles.lgaPercent, { color: getStatusColor(lga.status) }]}>
              {lga.apcPercent}%
            </Text>
            <View style={styles.lgaProgress}>
              <View style={[styles.lgaProgressFill, { width: `${(lga.reported / lga.units) * 100}%` }]} />
            </View>
            <Text style={styles.lgaUnits}>{lga.reported}/{lga.units} units</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
    );
  };

  const renderSubmitTab = () => (
    <View style={styles.submitSection}>
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryLight]}
        style={styles.submitHeader}
      >
        <Ionicons name="document-text" size={48} color={COLORS.surface} />
        <Text style={styles.submitTitle}>Submit Polling Unit Result</Text>
        <Text style={styles.submitSubtitle}>
          Party agents can submit verified results directly from polling units
        </Text>
      </LinearGradient>

      <View style={styles.submitForm}>
        <Text style={styles.formLabel}>Your Polling Unit</Text>
        <View style={styles.formValue}>
          <Ionicons name="location" size={20} color={COLORS.primary} />
          <Text style={styles.formValueText}>PU 005, Ward 01, Ikeja LGA</Text>
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={14} color={COLORS.primary} />
          </View>
        </View>

        <Text style={styles.formLabel}>Enter Vote Counts</Text>
        
        <View style={styles.voteInputRow}>
          <View style={[styles.partyTag, { backgroundColor: COLORS.primary }]}>
            <Text style={styles.partyTagText}>APC</Text>
          </View>
          <TextInput
            style={styles.voteInput}
            placeholder="0"
            keyboardType="numeric"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.voteInputRow}>
          <View style={[styles.partyTag, { backgroundColor: '#E31B23' }]}>
            <Text style={styles.partyTagText}>PDP</Text>
          </View>
          <TextInput
            style={styles.voteInput}
            placeholder="0"
            keyboardType="numeric"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.voteInputRow}>
          <View style={[styles.partyTag, { backgroundColor: '#00A651' }]}>
            <Text style={styles.partyTagText}>LP</Text>
          </View>
          <TextInput
            style={styles.voteInput}
            placeholder="0"
            keyboardType="numeric"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <View style={styles.voteInputRow}>
          <View style={[styles.partyTag, { backgroundColor: '#FF6B00' }]}>
            <Text style={styles.partyTagText}>NNPP</Text>
          </View>
          <TextInput
            style={styles.voteInput}
            placeholder="0"
            keyboardType="numeric"
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <Text style={styles.formLabel}>Upload Evidence (Optional)</Text>
        <TouchableOpacity style={styles.uploadButton}>
          <Ionicons name="camera" size={24} color={COLORS.primary} />
          <Text style={styles.uploadText}>Take Photo of Result Sheet</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.submitButton}
          onPress={() => Alert.alert('Success!', 'Your result has been submitted and is pending verification by 2 other agents.')}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.submitButtonGradient}
          >
            <Ionicons name="send" size={20} color={COLORS.surface} />
            <Text style={styles.submitButtonText}>Submit Result</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.submitNote}>
          Results require verification from 2 other registered party agents at your polling unit
        </Text>
      </View>
    </View>
  );

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <LinearGradient
          colors={[COLORS.primary, COLORS.primaryLight]}
          style={styles.header}
        >
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.surface} />
          </TouchableOpacity>
          <View style={styles.liveIndicator}>
            <Animated.View style={[styles.pulseDot, { transform: [{ scale: pulseAnim }] }]} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <TouchableOpacity 
            onPress={() => setAutoUpdate(!autoUpdate)}
            style={styles.autoUpdateButton}
          >
            <Ionicons 
              name={autoUpdate ? "refresh" : "refresh-outline"} 
              size={20} 
              color={COLORS.surface} 
            />
          </TouchableOpacity>
        </LinearGradient>

        {/* Title Section with Election Picker */}
        <View style={styles.titleSection}>
          <TouchableOpacity 
            style={styles.electionPicker}
            onPress={() => setShowElectionPicker(!showElectionPicker)}
          >
            <View style={styles.electionPickerContent}>
              <Text style={styles.electionTitle}>{currentElection.title}</Text>
              <Text style={styles.electionDate}>{currentElection.date}</Text>
            </View>
            <View style={styles.electionPickerIcon}>
              <Ionicons 
                name={showElectionPicker ? "chevron-up" : "chevron-down"} 
                size={24} 
                color={COLORS.primary} 
              />
            </View>
          </TouchableOpacity>
          
          {/* Election Dropdown */}
          {showElectionPicker && (
            <View style={styles.electionDropdown}>
              <Text style={styles.dropdownLabel}>Switch Election ({ongoingElections.length} live)</Text>
              {ongoingElections.map((election) => (
                <TouchableOpacity
                  key={election.id}
                  style={[
                    styles.electionOption,
                    selectedElectionId === election.id && styles.electionOptionSelected
                  ]}
                  onPress={() => {
                    setSelectedElectionId(election.id);
                    setShowElectionPicker(false);
                  }}
                >
                  <View style={styles.electionOptionLeft}>
                    <View style={[
                      styles.electionStatusDot,
                      { backgroundColor: election.leadingParty === 'APC' ? COLORS.primary : '#FF6B00' }
                    ]} />
                    <View>
                      <Text style={styles.electionOptionTitle}>{election.shortTitle}</Text>
                      <Text style={styles.electionOptionSubtitle}>
                        {Math.round((election.reportedUnits / election.totalPollingUnits) * 100)}% reported
                      </Text>
                    </View>
                  </View>
                  <View style={styles.electionOptionRight}>
                    <Text style={[
                      styles.electionLeadText,
                      { color: election.leadingParty === 'APC' ? COLORS.primary : '#FF6B00' }
                    ]}>
                      {election.leadingParty} {election.leadPercent}%
                    </Text>
                    {selectedElectionId === election.id && (
                      <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
          
          <Text style={styles.lastUpdateText}>
            Last updated: {lastUpdate.toLocaleTimeString()}
          </Text>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'results' && styles.activeTab]}
            onPress={() => setActiveTab('results')}
          >
            <Ionicons 
              name="bar-chart" 
              size={18} 
              color={activeTab === 'results' ? COLORS.primary : COLORS.textSecondary} 
            />
            <Text style={[styles.tabText, activeTab === 'results' && styles.activeTabText]}>
              Results
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'map' && styles.activeTab]}
            onPress={() => setActiveTab('map')}
          >
            <Ionicons 
              name="grid" 
              size={18} 
              color={activeTab === 'map' ? COLORS.primary : COLORS.textSecondary} 
            />
            <Text style={[styles.tabText, activeTab === 'map' && styles.activeTabText]}>
              LGA Map
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'submit' && styles.activeTab]}
            onPress={() => setActiveTab('submit')}
          >
            <Ionicons 
              name="add-circle" 
              size={18} 
              color={activeTab === 'submit' ? COLORS.primary : COLORS.textSecondary} 
            />
            <Text style={[styles.tabText, activeTab === 'submit' && styles.activeTabText]}>
              Submit
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {activeTab === 'results' && renderResultsTab()}
          {activeTab === 'map' && renderMapTab()}
          {activeTab === 'submit' && renderSubmitTab()}
          
          <View style={{ height: 40 }} />
        </ScrollView>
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
    paddingTop: 60,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeButton: {
    padding: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: BORDER_RADIUS.full,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    ...SHADOWS.medium,
  },
  pulseDot: {
    width: 8,
    height: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 4,
    marginRight: SPACING.sm,
  },
  liveText: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.8,
  },
  autoUpdateButton: {
    padding: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: BORDER_RADIUS.full,
  },
  titleSection: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  electionPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  electionPickerContent: {
    flex: 1,
  },
  electionPickerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  electionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  electionDate: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  electionDropdown: {
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    padding: SPACING.sm,
    ...SHADOWS.card,
  },
  dropdownLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  electionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginVertical: 2,
  },
  electionOptionSelected: {
    backgroundColor: `${COLORS.primary}10`,
  },
  electionOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  electionStatusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  electionOptionTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
  },
  electionOptionSubtitle: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  electionOptionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  electionLeadText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
  },
  lastUpdateText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  // Tab Navigation
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    gap: 6,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: FONTS.weights.semibold,
  },
  content: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  // Progress Section
  progressSection: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    margin: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    ...SHADOWS.card,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  progressCard: {
    backgroundColor: COLORS.surface,
  },
  progressStats: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  progressNumber: {
    fontSize: 42,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
  },
  progressLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  progressBar: {
    flex: 1,
    height: 12,
    backgroundColor: COLORS.border,
    borderRadius: 6,
    marginRight: SPACING.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  progressPercentage: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    width: 50,
    textAlign: 'right',
  },
  progressSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  // Results Section
  resultsSection: {
    padding: SPACING.lg,
  },
  resultCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  partyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  partyDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: SPACING.sm,
  },
  partyName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
    gap: 4,
  },
  trendText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
  },
  resultStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  voteCount: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },
  votePercentage: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
  },
  resultBar: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  resultFill: {
    height: '100%',
    borderRadius: 4,
  },
  // Updates Section
  updatesSection: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    margin: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
  },
  liveFeedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${COLORS.primary}15`,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
    gap: 6,
  },
  liveDotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  liveFeedText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  updateCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  updateIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  updateContent: {
    flex: 1,
  },
  updateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  updateTime: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginRight: SPACING.sm,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  verifiedText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  updateMessage: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    lineHeight: 20,
  },
  // Map/LGA Section
  mapSection: {
    padding: SPACING.lg,
  },
  mapSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  summaryCard: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
  },
  summaryLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  lgaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  lgaCard: {
    width: (width - SPACING.lg * 2 - SPACING.sm * 2) / 3,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.sm,
    ...SHADOWS.card,
  },
  lgaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  lgaName: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  lgaPercent: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    marginBottom: 4,
  },
  lgaProgress: {
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    marginBottom: 4,
    overflow: 'hidden',
  },
  lgaProgressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  lgaUnits: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
  // Submit Section
  submitSection: {
    flex: 1,
  },
  submitHeader: {
    padding: SPACING.xl,
    alignItems: 'center',
    borderBottomLeftRadius: BORDER_RADIUS.xl * 2,
    borderBottomRightRadius: BORDER_RADIUS.xl * 2,
  },
  submitTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  submitSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  submitForm: {
    padding: SPACING.lg,
  },
  formLabel: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
  },
  formValue: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    gap: SPACING.sm,
    ...SHADOWS.card,
  },
  formValueText: {
    flex: 1,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
  voteInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  partyTag: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    minWidth: 60,
    alignItems: 'center',
  },
  partyTagText: {
    color: COLORS.surface,
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
  },
  voteInput: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
    textAlign: 'center',
    ...SHADOWS.card,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  uploadText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  submitButton: {
    marginTop: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  submitButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  submitButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
  },
  submitNote: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
    lineHeight: 18,
  },
});