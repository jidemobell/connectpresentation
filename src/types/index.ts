// Core Types for APC Party Connect App

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  membershipId: string;
  profileImage?: string;
  isVerified: boolean;
  joinDate: Date;
  location: Location;
  role: UserRole;
  engagementScore: number;
  achievements: Achievement[];
}

export interface Location {
  country: string; // Nigeria
  state: string;
  lga: string; // Local Government Area
  ward: string;
  pollingUnit?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export type UserRole = 
  | 'member' 
  | 'ward_executive' 
  | 'lga_executive' 
  | 'state_executive' 
  | 'national_executive'
  | 'elected_official';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  dateEarned: Date;
  points: number;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  summary: string;
  imageUrl?: string;
  author: string;
  publishDate: Date;
  category: NewsCategory;
  scope: ContentScope;
  tags: string[];
  likes: number;
  comments: number;
  isUrgent?: boolean;
}

export type NewsCategory = 
  | 'national_politics'
  | 'state_updates'
  | 'local_news'
  | 'election_updates'
  | 'party_news'
  | 'achievements'
  | 'policy_updates';

export type ContentScope = {
  level: 'national' | 'state' | 'lga' | 'ward';
  targetLocations?: string[]; // For specific targeting
};

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  endDate?: Date;
  location: EventLocation;
  organizer: string;
  attendees: string[];
  maxAttendees?: number;
  isVirtual: boolean;
  meetingLink?: string;
  category: EventCategory;
  scope: ContentScope;
  requirements?: string[];
  agenda?: string[];
}

export interface EventLocation {
  name: string;
  address: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export type EventCategory = 
  | 'ward_meeting'
  | 'lga_meeting'
  | 'state_convention'
  | 'national_convention'
  | 'campaign_rally'
  | 'training_session'
  | 'volunteer_drive'
  | 'fundraising';

export interface ElectionData {
  id: string;
  title: string;
  date: Date;
  type: ElectionType;
  status: ElectionStatus;
  results?: ElectionResult[];
  liveUpdates: LiveUpdate[];
  participatingCandidates: Candidate[];
  voterTurnout?: {
    total: number;
    apc: number;
    percentage: number;
  };
}

export type ElectionType = 
  | 'presidential'
  | 'governorship'
  | 'senate'
  | 'house_of_reps'
  | 'state_assembly'
  | 'local_government'
  | 'party_primary';

export type ElectionStatus = 
  | 'upcoming'
  | 'ongoing'
  | 'concluded'
  | 'results_pending';

export interface ElectionResult {
  candidate: string;
  party: string;
  votes: number;
  percentage: number;
  isWinner?: boolean;
}

export interface LiveUpdate {
  id: string;
  timestamp: Date;
  message: string;
  location?: string;
  type: 'result' | 'incident' | 'announcement' | 'turnout';
  isVerified: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  position: string;
  party: string;
  imageUrl?: string;
  bio: string;
  manifesto?: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  type: NotificationType;
  isRead: boolean;
  actionUrl?: string;
  scope: ContentScope;
}

export type NotificationType = 
  | 'meeting_reminder'
  | 'news_update'
  | 'election_alert'
  | 'achievement_earned'
  | 'volunteer_opportunity'
  | 'dues_reminder'
  | 'general_announcement';

export interface VolunteerOpportunity {
  id: string;
  title: string;
  description: string;
  location: Location;
  date: Date;
  duration: string;
  volunteersNeeded: number;
  volunteersRegistered: number;
  category: VolunteerCategory;
  requirements?: string[];
  benefits?: string[];
}

export type VolunteerCategory = 
  | 'campaign_support'
  | 'voter_education'
  | 'community_outreach'
  | 'event_management'
  | 'digital_engagement'
  | 'youth_mobilization';

export interface DuesRecord {
  id: string;
  memberId: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'pending' | 'paid' | 'overdue';
  paymentMethod?: string;
  receiptNumber?: string;
}

export interface EngagementMetrics {
  totalMembers: number;
  activeMembers: number;
  eventAttendance: number;
  volunteerParticipation: number;
  newsEngagement: number;
  duesCompliance: number;
  overallScore: number;
}

export interface PoliticalOfficial {
  id: string;
  name: string;
  position: string;
  level: 'federal' | 'state' | 'local';
  constituency: string;
  imageUrl?: string;
  contactInfo: {
    email?: string;
    phone?: string;
    office?: string;
  };
  achievements: string[];
  socialMedia?: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}