// Constants for APC Party Connect App

export const APP_CONFIG = {
  name: 'APC PartyConnect',
  version: '1.0.0',
  tagline: 'Renewed Hope, Connected Future',
  supportEmail: 'support@apcpartyconnect.ng',
  websiteUrl: 'https://apc.com.ng',
};

// Nigerian Political Structure
export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi',
  'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun',
  'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];

// Sample LGAs for demonstration - would be loaded from API
export const SAMPLE_LGAS = {
  'Lagos': [
    'Agege', 'Ajeromi-Ifelodun', 'Alimosho', 'Amuwo-Odofin', 'Apapa',
    'Badagry', 'Epe', 'Eti-Osa', 'Ibeju-Lekki', 'Ifako-Ijaiye',
    'Ikeja', 'Ikorodu', 'Kosofe', 'Lagos Island', 'Lagos Mainland',
    'Mushin', 'Ojo', 'Oshodi-Isolo', 'Shomolu', 'Surulere'
  ],
  'Kano': [
    'Ajingi', 'Albasu', 'Bagwai', 'Bebeji', 'Bichi', 'Bunkure',
    'Dala', 'Dambatta', 'Dawakin Kudu', 'Dawakin Tofa', 'Doguwa',
    'Fagge', 'Gabasawa', 'Garko', 'Garun Mallam', 'Gaya', 'Gezawa',
    'Gwale', 'Gwarzo', 'Kabo', 'Kano Municipal', 'Karaye', 'Kibiya'
  ]
};

// App Colors - Sinn Féin Inspired Brand Colors
export const COLORS = {
  somecolor: '#DE1319',
  somenewcolor: '#079A3D',
  primary: '#006633', // Sinn Féin Dark Green
  primaryDark: '#004422',
  primaryLight: '#339955',
  secondary: '#4CAF50', // Sinn Féin Light Green
  secondaryLight: '#66BB6A',
  accent: '#FF8C00', // Sinn Féin Orange
  warning: '#FF9800',
  error: '#DC3545',
  
  // Modern gradient backgrounds
  background: '#F8FAFC',
  backgroundGradientStart: 'rgba(0, 102, 51, 0.03)', // Using green instead of orange
  backgroundGradientEnd: 'rgba(255, 255, 255, 1)',
  
  // Surface layers
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceSecondary: 'rgba(255, 255, 255, 0.8)',
  surfaceOverlay: 'rgba(255, 255, 255, 0.95)',
  
  // Text colors  
  text: '#1A202C',
  textSecondary: '#64748B',
  textLight: '#94A3B8',
  textOnPrimary: '#FFFFFF',
  
  // Borders and dividers
  border: 'rgba(226, 232, 240, 0.6)',
  borderLight: 'rgba(237, 242, 247, 0.8)',
  divider: 'rgba(148, 163, 184, 0.2)',
  
  // Special
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
  
  // Gradient definitions
  gradients: {
    primary: ['#006633', '#339955'], // Dark green to light green
    secondary: ['#4CAF50', '#66BB6A'], // Light green gradient
    accent: ['#FF8C00', '#FFA726'], // Orange gradient
    warning: ['#FF9800', '#FFB74D'],
    error: ['#DC3545', '#E57373'],
    surface: ['#FFFFFF', '#F8FAFC'],
    background: ['rgba(0, 102, 51, 0.02)', 'rgba(255, 255, 255, 1)'], // Green tint instead of orange
  },
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 19,
    xxl: 22,
    xxxl: 28,
    hero: 34
  },
  weights: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  }
};

export const SHADOWS = {
  light: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  strong: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  // Colored shadows for gradient cards
  primaryShadow: {
    shadowColor: '#006633', // Green shadow instead of orange
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  secondaryShadow: {
    shadowColor: '#4CAF50', // Light green shadow instead of blue
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  // Navigation shadow
  navigation: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999
};

// Achievement Points System
export const ACHIEVEMENT_POINTS = {
  PROFILE_COMPLETE: 100,
  FIRST_EVENT_ATTENDANCE: 200,
  VOLUNTEER_PARTICIPATION: 150,
  NEWS_ENGAGEMENT: 50,
  DUES_PAYMENT: 100,
  REFERRAL: 300,
  COMMUNITY_CHAMPION: 500,
  ELECTION_PARTICIPATION: 400
};

// Notification Settings
export const NOTIFICATION_TYPES = {
  MEETING_REMINDER: 'meeting_reminder',
  NEWS_UPDATE: 'news_update',
  ELECTION_ALERT: 'election_alert',
  ACHIEVEMENT_EARNED: 'achievement_earned',
  VOLUNTEER_OPPORTUNITY: 'volunteer_opportunity',
  DUES_REMINDER: 'dues_reminder',
  GENERAL_ANNOUNCEMENT: 'general_announcement'
};

export const API_ENDPOINTS = {
  BASE_URL: 'https://api.apcpartyconnect.ng/v1',
  AUTH: '/auth',
  USERS: '/users',
  NEWS: '/news',
  EVENTS: '/events',
  ELECTIONS: '/elections',
  NOTIFICATIONS: '/notifications',
  VOLUNTEERS: '/volunteers',
  DUES: '/dues'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Please check your internet connection and try again.',
  SERVER_ERROR: 'Server error occurred. Please try again later.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  USER_NOT_FOUND: 'User not found.',
  VALIDATION_ERROR: 'Please fill in all required fields correctly.',
  LOCATION_ERROR: 'Unable to get your location. Please select manually.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully!',
  EVENT_REGISTERED: 'Successfully registered for event!',
  VOLUNTEER_REGISTERED: 'Thank you for volunteering!',
  DUES_PAID: 'Dues payment successful!',
  NOTIFICATION_SENT: 'Notification sent successfully!'
};