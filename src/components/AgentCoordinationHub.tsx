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

interface AgentCoordinationHubProps {
  visible: boolean;
  onClose: () => void;
}

// Mock agent data
const agents = [
  { id: 1, name: 'Chukwuma Obi', unit: 'PU 001', ward: 'Ward 01', lga: 'Ikeja', status: 'active', lastSeen: '2 min ago', hasIssue: false },
  { id: 2, name: 'Fatima Bello', unit: 'PU 002', ward: 'Ward 01', lga: 'Ikeja', status: 'active', lastSeen: '5 min ago', hasIssue: false },
  { id: 3, name: 'Adebayo Johnson', unit: 'PU 003', ward: 'Ward 01', lga: 'Ikeja', status: 'issue', lastSeen: '1 min ago', hasIssue: true, issue: 'Vote buying reported' },
  { id: 4, name: 'Grace Nnamdi', unit: 'PU 004', ward: 'Ward 01', lga: 'Ikeja', status: 'active', lastSeen: '8 min ago', hasIssue: false },
  { id: 5, name: 'Mohammed Yusuf', unit: 'PU 005', ward: 'Ward 02', lga: 'Ikeja', status: 'offline', lastSeen: '45 min ago', hasIssue: false },
  { id: 6, name: 'Ngozi Eze', unit: 'PU 006', ward: 'Ward 02', lga: 'Ikeja', status: 'active', lastSeen: '3 min ago', hasIssue: false },
  { id: 7, name: 'Ibrahim Musa', unit: 'PU 007', ward: 'Ward 02', lga: 'Ikeja', status: 'issue', lastSeen: 'Just now', hasIssue: true, issue: 'Intimidation observed' },
  { id: 8, name: 'Blessing Okoro', unit: 'PU 008', ward: 'Ward 03', lga: 'Ikeja', status: 'active', lastSeen: '12 min ago', hasIssue: false },
  { id: 9, name: 'Yusuf Abdullahi', unit: 'PU 009', ward: 'Ward 03', lga: 'Ikeja', status: 'active', lastSeen: '6 min ago', hasIssue: false },
  { id: 10, name: 'Chioma Okonkwo', unit: 'PU 010', ward: 'Ward 03', lga: 'Ikeja', status: 'offline', lastSeen: '1 hour ago', hasIssue: false },
];

// Mock incidents
const incidents = [
  { id: 1, type: 'vote_buying', location: 'PU 003, Ward 01, Ikeja', time: '10 min ago', agent: 'Adebayo Johnson', status: 'investigating', description: 'Suspected vote buying observed near polling unit entrance', hasEvidence: true },
  { id: 2, type: 'intimidation', location: 'PU 007, Ward 02, Ikeja', time: '5 min ago', agent: 'Ibrahim Musa', status: 'new', description: 'Group of thugs intimidating voters in queue', hasEvidence: true },
  { id: 3, type: 'equipment', location: 'PU 012, Ward 04, Alimosho', time: '25 min ago', agent: 'Emeka Ugwu', status: 'resolved', description: 'BVAS machine malfunction - replaced by INEC', hasEvidence: false },
  { id: 4, type: 'delay', location: 'PU 045, Ward 08, Eti-Osa', time: '1 hour ago', agent: 'Amina Suleiman', status: 'resolved', description: 'Late opening of polls - started at 9:45 AM', hasEvidence: false },
];

// Mock broadcasts
const broadcasts = [
  { id: 1, from: 'State Coordinator', time: '15 min ago', message: 'All agents: Please ensure you document any irregularities with photo evidence. Stay vigilant.', priority: 'high' },
  { id: 2, from: 'LGA Coordinator', time: '30 min ago', message: 'Ikeja agents: Voter turnout is excellent. Keep encouraging peaceful participation.', priority: 'normal' },
  { id: 3, from: 'National HQ', time: '1 hour ago', message: 'Reminder: Submit results within 30 minutes of counting completion.', priority: 'normal' },
];

export default function AgentCoordinationHub({ visible, onClose }: AgentCoordinationHubProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'agents' | 'incidents' | 'broadcast'>('overview');
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedIncidentType, setSelectedIncidentType] = useState('');
  
  // Animation for pulse effect
  const pulseAnim = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.3, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return COLORS.primary;
      case 'issue': return COLORS.error;
      case 'offline': return COLORS.textLight;
      default: return COLORS.textSecondary;
    }
  };

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case 'vote_buying': return 'cash';
      case 'intimidation': return 'warning';
      case 'equipment': return 'construct';
      case 'delay': return 'time';
      default: return 'alert-circle';
    }
  };

  const getIncidentColor = (status: string) => {
    switch (status) {
      case 'new': return COLORS.error;
      case 'investigating': return COLORS.accent;
      case 'resolved': return COLORS.primary;
      default: return COLORS.textSecondary;
    }
  };

  const activeAgents = agents.filter(a => a.status === 'active').length;
  const issueAgents = agents.filter(a => a.status === 'issue').length;
  const offlineAgents = agents.filter(a => a.status === 'offline').length;

  const renderOverview = () => (
    <View style={styles.overviewContainer}>
      {/* Status Summary */}
      <View style={styles.summaryGrid}>
        <TouchableOpacity style={[styles.summaryCard, { backgroundColor: `${COLORS.primary}15` }]}>
          <Ionicons name="checkmark-circle" size={32} color={COLORS.primary} />
          <Text style={[styles.summaryNumber, { color: COLORS.primary }]}>{activeAgents}</Text>
          <Text style={styles.summaryLabel}>Active Agents</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.summaryCard, { backgroundColor: `${COLORS.error}15` }]}>
          <Ionicons name="alert-circle" size={32} color={COLORS.error} />
          <Text style={[styles.summaryNumber, { color: COLORS.error }]}>{issueAgents}</Text>
          <Text style={styles.summaryLabel}>Reporting Issues</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.summaryCard, { backgroundColor: `${COLORS.textLight}20` }]}>
          <Ionicons name="radio-button-off" size={32} color={COLORS.textLight} />
          <Text style={[styles.summaryNumber, { color: COLORS.textSecondary }]}>{offlineAgents}</Text>
          <Text style={styles.summaryLabel}>Offline</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity 
          style={styles.quickActionButton}
          onPress={() => setShowReportModal(true)}
        >
          <LinearGradient
            colors={[COLORS.error, '#FF6B6B']}
            style={styles.quickActionGradient}
          >
            <Ionicons name="warning" size={24} color={COLORS.surface} />
            <Text style={styles.quickActionText}>Report Incident</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionButton}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryLight]}
            style={styles.quickActionGradient}
          >
            <Ionicons name="megaphone" size={24} color={COLORS.surface} />
            <Text style={styles.quickActionText}>Send Broadcast</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Recent Incidents */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Incidents</Text>
        <TouchableOpacity onPress={() => setActiveTab('incidents')}>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      {incidents.slice(0, 2).map(incident => (
        <TouchableOpacity key={incident.id} style={styles.incidentCard}>
          <View style={[styles.incidentIcon, { backgroundColor: `${getIncidentColor(incident.status)}15` }]}>
            <Ionicons name={getIncidentIcon(incident.type) as any} size={20} color={getIncidentColor(incident.status)} />
          </View>
          <View style={styles.incidentContent}>
            <View style={styles.incidentHeader}>
              <Text style={styles.incidentLocation}>{incident.location}</Text>
              <View style={[styles.statusBadge, { backgroundColor: `${getIncidentColor(incident.status)}20` }]}>
                <Text style={[styles.statusText, { color: getIncidentColor(incident.status) }]}>
                  {incident.status.toUpperCase()}
                </Text>
              </View>
            </View>
            <Text style={styles.incidentDescription} numberOfLines={1}>{incident.description}</Text>
            <Text style={styles.incidentTime}>{incident.time} • {incident.agent}</Text>
          </View>
        </TouchableOpacity>
      ))}

      {/* Latest Broadcasts */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest Broadcasts</Text>
        <TouchableOpacity onPress={() => setActiveTab('broadcast')}>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      {broadcasts.slice(0, 2).map(broadcast => (
        <View key={broadcast.id} style={[styles.broadcastCard, broadcast.priority === 'high' && styles.highPriorityBroadcast]}>
          <View style={styles.broadcastHeader}>
            <Text style={styles.broadcastFrom}>{broadcast.from}</Text>
            {broadcast.priority === 'high' && (
              <View style={styles.priorityBadge}>
                <Text style={styles.priorityText}>URGENT</Text>
              </View>
            )}
          </View>
          <Text style={styles.broadcastMessage}>{broadcast.message}</Text>
          <Text style={styles.broadcastTime}>{broadcast.time}</Text>
        </View>
      ))}
    </View>
  );

  const renderAgents = () => (
    <View style={styles.agentsContainer}>
      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterTabs}>
        <TouchableOpacity style={[styles.filterTab, styles.activeFilter]}>
          <Text style={styles.activeFilterText}>All ({agents.length})</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterText}>Active ({activeAgents})</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterText}>Issues ({issueAgents})</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterText}>Offline ({offlineAgents})</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Agent List */}
      {agents.map(agent => (
        <TouchableOpacity key={agent.id} style={styles.agentCard}>
          <View style={styles.agentAvatar}>
            <Text style={styles.agentInitial}>{agent.name.charAt(0)}</Text>
            <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(agent.status) }]} />
          </View>
          <View style={styles.agentInfo}>
            <Text style={styles.agentName}>{agent.name}</Text>
            <Text style={styles.agentLocation}>{agent.unit} • {agent.ward} • {agent.lga}</Text>
            {agent.hasIssue && (
              <View style={styles.issueTag}>
                <Ionicons name="warning" size={12} color={COLORS.error} />
                <Text style={styles.issueText}>{agent.issue}</Text>
              </View>
            )}
          </View>
          <View style={styles.agentMeta}>
            <Text style={styles.lastSeen}>{agent.lastSeen}</Text>
            <TouchableOpacity style={styles.contactButton}>
              <Ionicons name="chatbubble" size={16} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderIncidents = () => (
    <View style={styles.incidentsContainer}>
      {/* Stats Row */}
      <View style={styles.incidentStats}>
        <View style={styles.incidentStat}>
          <Text style={[styles.incidentStatNumber, { color: COLORS.error }]}>
            {incidents.filter(i => i.status === 'new').length}
          </Text>
          <Text style={styles.incidentStatLabel}>New</Text>
        </View>
        <View style={styles.incidentStat}>
          <Text style={[styles.incidentStatNumber, { color: COLORS.accent }]}>
            {incidents.filter(i => i.status === 'investigating').length}
          </Text>
          <Text style={styles.incidentStatLabel}>Investigating</Text>
        </View>
        <View style={styles.incidentStat}>
          <Text style={[styles.incidentStatNumber, { color: COLORS.primary }]}>
            {incidents.filter(i => i.status === 'resolved').length}
          </Text>
          <Text style={styles.incidentStatLabel}>Resolved</Text>
        </View>
      </View>

      {/* Incident List */}
      {incidents.map(incident => (
        <TouchableOpacity key={incident.id} style={styles.incidentDetailCard}>
          <View style={styles.incidentDetailHeader}>
            <View style={[styles.incidentTypeIcon, { backgroundColor: `${getIncidentColor(incident.status)}15` }]}>
              <Ionicons name={getIncidentIcon(incident.type) as any} size={24} color={getIncidentColor(incident.status)} />
            </View>
            <View style={styles.incidentDetailInfo}>
              <Text style={styles.incidentDetailLocation}>{incident.location}</Text>
              <Text style={styles.incidentDetailTime}>{incident.time}</Text>
            </View>
            <View style={[styles.statusBadgeLarge, { backgroundColor: `${getIncidentColor(incident.status)}20` }]}>
              <Text style={[styles.statusTextLarge, { color: getIncidentColor(incident.status) }]}>
                {incident.status.toUpperCase()}
              </Text>
            </View>
          </View>
          <Text style={styles.incidentDetailDescription}>{incident.description}</Text>
          <View style={styles.incidentDetailFooter}>
            <Text style={styles.incidentAgent}>Reported by: {incident.agent}</Text>
            {incident.hasEvidence && (
              <View style={styles.evidenceBadge}>
                <Ionicons name="camera" size={12} color={COLORS.primary} />
                <Text style={styles.evidenceText}>Evidence</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      ))}

      {/* Report New Button */}
      <TouchableOpacity 
        style={styles.reportNewButton}
        onPress={() => setShowReportModal(true)}
      >
        <Ionicons name="add-circle" size={20} color={COLORS.surface} />
        <Text style={styles.reportNewText}>Report New Incident</Text>
      </TouchableOpacity>
    </View>
  );

  const renderBroadcast = () => (
    <View style={styles.broadcastContainer}>
      {/* Compose New */}
      <TouchableOpacity style={styles.composeButton}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.primaryLight]}
          style={styles.composeGradient}
        >
          <Ionicons name="create" size={20} color={COLORS.surface} />
          <Text style={styles.composeText}>Compose New Broadcast</Text>
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.broadcastSectionTitle}>Message History</Text>

      {broadcasts.map(broadcast => (
        <View key={broadcast.id} style={[styles.broadcastDetailCard, broadcast.priority === 'high' && styles.highPriorityDetail]}>
          <View style={styles.broadcastDetailHeader}>
            <View style={styles.broadcastAvatar}>
              <Ionicons name="person" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.broadcastDetailInfo}>
              <Text style={styles.broadcastDetailFrom}>{broadcast.from}</Text>
              <Text style={styles.broadcastDetailTime}>{broadcast.time}</Text>
            </View>
            {broadcast.priority === 'high' && (
              <View style={styles.urgentBadge}>
                <Text style={styles.urgentText}>URGENT</Text>
              </View>
            )}
          </View>
          <Text style={styles.broadcastDetailMessage}>{broadcast.message}</Text>
          <View style={styles.broadcastActions}>
            <TouchableOpacity style={styles.broadcastAction}>
              <Ionicons name="arrow-redo" size={16} color={COLORS.primary} />
              <Text style={styles.broadcastActionText}>Forward</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.broadcastAction}>
              <Ionicons name="copy" size={16} color={COLORS.primary} />
              <Text style={styles.broadcastActionText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );

  const renderReportModal = () => (
    <Modal
      visible={showReportModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowReportModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.reportModal}>
          <View style={styles.reportModalHeader}>
            <Text style={styles.reportModalTitle}>Report Incident</Text>
            <TouchableOpacity onPress={() => setShowReportModal(false)}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.reportModalContent}>
            <Text style={styles.reportLabel}>Incident Type</Text>
            <View style={styles.incidentTypeGrid}>
              {[
                { type: 'vote_buying', label: 'Vote Buying', icon: 'cash' },
                { type: 'intimidation', label: 'Intimidation', icon: 'warning' },
                { type: 'equipment', label: 'Equipment Issue', icon: 'construct' },
                { type: 'delay', label: 'Delay', icon: 'time' },
              ].map(item => (
                <TouchableOpacity 
                  key={item.type}
                  style={[
                    styles.incidentTypeButton,
                    selectedIncidentType === item.type && styles.selectedIncidentType
                  ]}
                  onPress={() => setSelectedIncidentType(item.type)}
                >
                  <Ionicons 
                    name={item.icon as any} 
                    size={24} 
                    color={selectedIncidentType === item.type ? COLORS.surface : COLORS.primary} 
                  />
                  <Text style={[
                    styles.incidentTypeLabel,
                    selectedIncidentType === item.type && styles.selectedIncidentTypeLabel
                  ]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.reportLabel}>Description</Text>
            <TextInput
              style={styles.reportInput}
              placeholder="Describe what you observed..."
              placeholderTextColor={COLORS.textLight}
              multiline
              numberOfLines={4}
            />

            <Text style={styles.reportLabel}>Evidence (Optional)</Text>
            <TouchableOpacity style={styles.uploadEvidenceButton}>
              <Ionicons name="camera" size={24} color={COLORS.primary} />
              <Text style={styles.uploadEvidenceText}>Take Photo / Record Video</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.submitReportButton}
              onPress={() => {
                setShowReportModal(false);
                Alert.alert('Report Submitted', 'Your incident report has been sent to the coordination center.');
              }}
            >
              <Text style={styles.submitReportText}>Submit Report</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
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
          <Text style={styles.headerTitle}>Agent Coordination</Text>
          <View style={styles.headerBadge}>
            <Animated.View style={[styles.liveDot, { transform: [{ scale: pulseAnim }] }]} />
            <Text style={styles.headerBadgeText}>{activeAgents} Online</Text>
          </View>
        </LinearGradient>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          {[
            { key: 'overview', label: 'Overview', icon: 'grid' },
            { key: 'agents', label: 'Agents', icon: 'people' },
            { key: 'incidents', label: 'Incidents', icon: 'warning' },
            { key: 'broadcast', label: 'Broadcast', icon: 'megaphone' },
          ].map(tab => (
            <TouchableOpacity 
              key={tab.key}
              style={[styles.tab, activeTab === tab.key && styles.activeTab]}
              onPress={() => setActiveTab(tab.key as any)}
            >
              <Ionicons 
                name={tab.icon as any} 
                size={18} 
                color={activeTab === tab.key ? COLORS.primary : COLORS.textSecondary} 
              />
              <Text style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'agents' && renderAgents()}
          {activeTab === 'incidents' && renderIncidents()}
          {activeTab === 'broadcast' && renderBroadcast()}
          <View style={{ height: 40 }} />
        </ScrollView>

        {renderReportModal()}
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
    alignItems: 'center',
  },
  closeButton: {
    padding: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: BORDER_RADIUS.full,
  },
  headerTitle: {
    flex: 1,
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
    marginLeft: SPACING.md,
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4ADE80',
  },
  headerBadgeText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.surface,
    fontWeight: FONTS.weights.medium,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    gap: 4,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: FONTS.weights.semibold,
  },
  content: {
    flex: 1,
  },
  // Overview Styles
  overviewContainer: {
    padding: SPACING.lg,
  },
  summaryGrid: {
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
    marginTop: SPACING.xs,
  },
  summaryLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
    textAlign: 'center',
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
    marginTop: SPACING.lg,
  },
  seeAllText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  quickActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  quickActionButton: {
    flex: 1,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  quickActionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  quickActionText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.surface,
  },
  // Incident Card Styles
  incidentCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.card,
  },
  incidentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  incidentContent: {
    flex: 1,
  },
  incidentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  incidentLocation: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
  },
  statusText: {
    fontSize: 10,
    fontWeight: FONTS.weights.bold,
  },
  incidentDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  incidentTime: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
  },
  // Broadcast Card Styles
  broadcastCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.card,
  },
  highPriorityBroadcast: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.error,
  },
  broadcastHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  broadcastFrom: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
  },
  priorityBadge: {
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
  },
  broadcastMessage: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.xs,
  },
  broadcastTime: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
  },
  // Agent Styles
  agentsContainer: {
    padding: SPACING.md,
  },
  filterTabs: {
    marginBottom: SPACING.md,
  },
  filterTab: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginRight: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surface,
  },
  activeFilter: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
  },
  activeFilterText: {
    color: COLORS.surface,
    fontWeight: FONTS.weights.semibold,
  },
  agentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.card,
  },
  agentAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
    position: 'relative',
  },
  agentInitial: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  agentInfo: {
    flex: 1,
  },
  agentName: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
    marginBottom: 2,
  },
  agentLocation: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },
  issueTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  issueText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.error,
    fontWeight: FONTS.weights.medium,
  },
  agentMeta: {
    alignItems: 'flex-end',
  },
  lastSeen: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  contactButton: {
    padding: SPACING.xs,
    backgroundColor: `${COLORS.primary}15`,
    borderRadius: BORDER_RADIUS.sm,
  },
  // Incidents Detail Styles
  incidentsContainer: {
    padding: SPACING.lg,
  },
  incidentStats: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    ...SHADOWS.card,
  },
  incidentStat: {
    flex: 1,
    alignItems: 'center',
  },
  incidentStatNumber: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
  },
  incidentStatLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  incidentDetailCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  incidentDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  incidentTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  incidentDetailInfo: {
    flex: 1,
  },
  incidentDetailLocation: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
  },
  incidentDetailTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  statusBadgeLarge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  statusTextLarge: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
  },
  incidentDetailDescription: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  incidentDetailFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  incidentAgent: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  evidenceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${COLORS.primary}15`,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
    gap: 4,
  },
  evidenceText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  reportNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.error,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  reportNewText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.surface,
  },
  // Broadcast Detail Styles
  broadcastContainer: {
    padding: SPACING.lg,
  },
  composeButton: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  composeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  composeText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.surface,
  },
  broadcastSectionTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  broadcastDetailCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  highPriorityDetail: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.error,
  },
  broadcastDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  broadcastAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  broadcastDetailInfo: {
    flex: 1,
  },
  broadcastDetailFrom: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
  },
  broadcastDetailTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  urgentBadge: {
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
  },
  urgentText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
  },
  broadcastDetailMessage: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  broadcastActions: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  broadcastAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  broadcastActionText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  // Report Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  reportModal: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.xl * 2,
    borderTopRightRadius: BORDER_RADIUS.xl * 2,
    maxHeight: '85%',
  },
  reportModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  reportModalTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
  },
  reportModalContent: {
    padding: SPACING.lg,
  },
  reportLabel: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
  },
  incidentTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  incidentTypeButton: {
    width: (width - SPACING.lg * 2 - SPACING.sm) / 2 - SPACING.sm / 2,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  selectedIncidentType: {
    backgroundColor: COLORS.primary,
  },
  incidentTypeLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: FONTS.weights.medium,
  },
  selectedIncidentTypeLabel: {
    color: COLORS.surface,
  },
  reportInput: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  uploadEvidenceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  uploadEvidenceText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: FONTS.weights.medium,
  },
  submitReportButton: {
    backgroundColor: COLORS.error,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  submitReportText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.surface,
  },
});
