import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS } from '../constants';

// Mock events data
const eventsData = [
  {
    id: 1,
    title: 'Ward Meeting - Ikeja North',
    date: '2024-01-16',
    time: '18:00',
    endTime: '20:00',
    location: 'Community Hall, Allen Avenue',
    type: 'ward_meeting',
    organizer: 'Ward Chairman - Ikeja North',
    attendees: 45,
    maxAttendees: 100,
    description: 'Monthly ward meeting to discuss community development projects and upcoming events.',
    isRegistered: true,
    isVirtual: false,
    agenda: [
      'Opening prayers and introductions',
      'Review of previous meeting minutes',
      'Community development updates',
      'Upcoming election preparations',
      'AOB (Any Other Business)'
    ]
  },
  {
    id: 2,
    title: 'Lagos State Youth Convention',
    date: '2024-01-18',
    time: '10:00',
    endTime: '16:00',
    location: 'Teslim Balogun Stadium, Surulere',
    type: 'state_convention',
    organizer: 'APC Lagos State Youth Wing',
    attendees: 2500,
    maxAttendees: 5000,
    description: 'Annual youth convention focusing on leadership development and political engagement.',
    isRegistered: false,
    isVirtual: false,
    agenda: [
      'Registration and networking',
      'Opening ceremony',
      'Keynote address by Governor',
      'Leadership workshops',
      'Closing remarks and awards'
    ]
  },
  {
    id: 3,
    title: 'Digital Campaign Training',
    date: '2024-01-20',
    time: '14:00',
    endTime: '17:00',
    location: 'Virtual Event',
    type: 'training_session',
    organizer: 'APC Digital Media Team',
    attendees: 120,
    maxAttendees: 200,
    description: 'Training session on modern digital campaign strategies and social media engagement.',
    isRegistered: true,
    isVirtual: true,
    meetingLink: 'https://meet.apcpartyconnect.ng/digital-training',
    agenda: [
      'Introduction to digital campaigning',
      'Social media best practices',
      'Content creation workshop',
      'Analytics and measurement',
      'Q&A session'
    ]
  },
  {
    id: 4,
    title: 'Community Volunteer Drive',
    date: '2024-01-22',
    time: '09:00',
    endTime: '15:00',
    location: 'Various locations across Lagos',
    type: 'volunteer_drive',
    organizer: 'Lagos APC Community Outreach',
    attendees: 80,
    maxAttendees: 150,
    description: 'Community service initiative focusing on environmental cleanup and youth mentorship.',
    isRegistered: false,
    isVirtual: false,
  }
];

const eventTypes = [
  { key: 'all', label: 'All Events', icon: 'calendar-outline' },
  { key: 'ward_meeting', label: 'Ward Meetings', icon: 'people-outline' },
  { key: 'state_convention', label: 'Conventions', icon: 'flag-outline' },
  { key: 'training_session', label: 'Training', icon: 'school-outline' },
  { key: 'volunteer_drive', label: 'Volunteer', icon: 'hand-left-outline' },
];

export default function EventsScreen() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const filteredEvents = eventsData.filter(event => 
    selectedType === 'all' || event.type === selectedType
  );

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'ward_meeting': return COLORS.primary;
      case 'state_convention': return COLORS.secondary;
      case 'training_session': return COLORS.accent;
      case 'volunteer_drive': return COLORS.warning;
      default: return COLORS.textSecondary;
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'ward_meeting': return 'people';
      case 'state_convention': return 'flag';
      case 'training_session': return 'school';
      case 'volunteer_drive': return 'hand-left';
      default: return 'calendar';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleEventPress = (event: any) => {
    setSelectedEvent(event);
    setModalVisible(true);
  };

  const handleRegister = (eventId: number) => {
    // Handle event registration logic
    console.log('Registering for event:', eventId);
    setModalVisible(false);
  };

  return (
    <LinearGradient
      colors={[COLORS.gradients.background[0], COLORS.gradients.background[1]]}
      style={styles.container}
    >
      {/* Event Type Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {eventTypes.map((type) => (
          <TouchableOpacity
            key={type.key}
            style={[
              styles.filterButton,
              selectedType === type.key && styles.activeFilterButton
            ]}
            onPress={() => setSelectedType(type.key)}
          >
            <Ionicons 
              name={type.icon as any} 
              size={20} 
              color={selectedType === type.key ? COLORS.background : COLORS.textSecondary} 
            />
            <Text style={[
              styles.filterText,
              selectedType === type.key && styles.activeFilterText
            ]}>
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Events List */}
      <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
        {filteredEvents.map((event) => (
          <TouchableOpacity 
            key={event.id} 
            style={styles.eventCard}
            onPress={() => handleEventPress(event)}
          >
            {/* Event Header */}
            <View style={styles.eventHeader}>
              <View style={[styles.eventTypeIcon, { backgroundColor: getEventTypeColor(event.type) }]}>
                <Ionicons 
                  name={getEventTypeIcon(event.type) as any} 
                  size={20} 
                  color={COLORS.background} 
                />
              </View>
              <View style={styles.eventBasicInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventOrganizer}>{event.organizer}</Text>
              </View>
              {event.isRegistered && (
                <View style={styles.registeredBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={COLORS.accent} />
                </View>
              )}
            </View>

            {/* Event Details */}
            <View style={styles.eventDetails}>
              <View style={styles.eventDetailRow}>
                <Ionicons name="calendar" size={16} color={COLORS.textSecondary} />
                <Text style={styles.eventDetailText}>
                  {formatDate(event.date)} • {formatTime(event.time)}
                  {event.endTime && ` - ${formatTime(event.endTime)}`}
                </Text>
              </View>
              
              <View style={styles.eventDetailRow}>
                <Ionicons 
                  name={event.isVirtual ? "videocam" : "location"} 
                  size={16} 
                  color={COLORS.textSecondary} 
                />
                <Text style={styles.eventDetailText}>{event.location}</Text>
              </View>

              <View style={styles.eventDetailRow}>
                <Ionicons name="people" size={16} color={COLORS.textSecondary} />
                <Text style={styles.eventDetailText}>
                  {event.attendees}/{event.maxAttendees} attendees
                </Text>
              </View>
            </View>

            {/* Event Description */}
            <Text style={styles.eventDescription} numberOfLines={2}>
              {event.description}
            </Text>

            {/* Attendance Progress */}
            <View style={styles.attendanceContainer}>
              <View style={styles.attendanceBar}>
                <View 
                  style={[
                    styles.attendanceFill,
                    { 
                      width: `${(event.attendees / event.maxAttendees) * 100}%`,
                      backgroundColor: getEventTypeColor(event.type)
                    }
                  ]} 
                />
              </View>
              <Text style={styles.attendanceText}>
                {Math.round((event.attendees / event.maxAttendees) * 100)}% full
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredEvents.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyTitle}>No events found</Text>
            <Text style={styles.emptySubtitle}>Check back later for upcoming events</Text>
          </View>
        )}
      </ScrollView>

      {/* Event Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedEvent && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{selectedEvent.title}</Text>
                  <TouchableOpacity 
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Ionicons name="close" size={24} color={COLORS.text} />
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.modalBody}>
                  <Text style={styles.modalDescription}>{selectedEvent.description}</Text>

                  {selectedEvent.agenda && (
                    <View style={styles.agendaSection}>
                      <Text style={styles.agendaTitle}>Agenda</Text>
                      {selectedEvent.agenda.map((item: string, index: number) => (
                        <View key={index} style={styles.agendaItem}>
                          <Text style={styles.agendaBullet}>•</Text>
                          <Text style={styles.agendaText}>{item}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {selectedEvent.meetingLink && (
                    <TouchableOpacity style={styles.meetingLinkButton}>
                      <Ionicons name="videocam" size={20} color={COLORS.primary} />
                      <Text style={styles.meetingLinkText}>Join Virtual Meeting</Text>
                    </TouchableOpacity>
                  )}
                </ScrollView>

                <View style={styles.modalFooter}>
                  {!selectedEvent.isRegistered ? (
                    <TouchableOpacity 
                      style={styles.registerButton}
                      onPress={() => handleRegister(selectedEvent.id)}
                    >
                      <Text style={styles.registerButtonText}>Register for Event</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.registeredStatus}>
                      <Ionicons name="checkmark-circle" size={20} color={COLORS.accent} />
                      <Text style={styles.registeredText}>You're registered!</Text>
                    </View>
                  )}
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterContainer: {
    maxHeight: 60,
  },
  filterContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    marginRight: SPACING.sm,
  },
  activeFilterButton: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
    fontWeight: '600',
  },
  activeFilterText: {
    color: COLORS.background,
  },
  eventsList: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  eventCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    elevation: 2,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  eventTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  eventBasicInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 2,
  },
  eventOrganizer: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  registeredBadge: {
    marginLeft: SPACING.sm,
  },
  eventDetails: {
    marginBottom: SPACING.md,
  },
  eventDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  eventDetailText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    marginLeft: SPACING.xs,
  },
  eventDescription: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  attendanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendanceBar: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    marginRight: SPACING.sm,
  },
  attendanceFill: {
    height: '100%',
    borderRadius: 2,
  },
  attendanceText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl * 2,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.lg,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
    marginRight: SPACING.md,
  },
  closeButton: {
    padding: SPACING.xs,
  },
  modalBody: {
    padding: SPACING.lg,
  },
  modalDescription: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  agendaSection: {
    marginBottom: SPACING.lg,
  },
  agendaTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  agendaItem: {
    flexDirection: 'row',
    marginBottom: SPACING.sm,
  },
  agendaBullet: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    marginRight: SPACING.sm,
    fontWeight: 'bold',
  },
  agendaText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    flex: 1,
  },
  meetingLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.lg,
  },
  meetingLinkText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: SPACING.sm,
  },
  modalFooter: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    borderRadius: 12,
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  registeredStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  registeredText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.accent,
    marginLeft: SPACING.sm,
  },
});