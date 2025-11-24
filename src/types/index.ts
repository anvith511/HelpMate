// Core App Types
export type UserRole = 'VOLUNTEER' | 'USER';

export type HelpCategory = 
  | 'MEDICAL'
  | 'TRANSPORT'
  | 'GROCERIES'
  | 'HOUSEHOLD'
  | 'TECHNOLOGY'
  | 'EDUCATION'
  | 'ELDERLY_CARE'
  | 'CHILDCARE'
  | 'PET_CARE'
  | 'MOVING'
  | 'REPAIRS'
  | 'GARDENING'
  | 'COOKING'
  | 'COMPANIONSHIP'
  | 'EMERGENCY'
  | 'OTHER';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type RequestStatus = 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
export type MessageType = 'TEXT' | 'IMAGE' | 'LOCATION' | 'SYSTEM';

// User and Profile Types
export interface User {
  id: string;
  clerkId: string;
  role: UserRole;
  email: string;
  profile?: Profile;
  createdAt: Date;
  updatedAt: Date;
}

export interface Profile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  bio?: string;
  phoneNumber?: string;
  avatar?: string;
  location?: Location;
  skills: string[];
  needs: string[];
  isAvailable: boolean;
  rating?: number;
  reviewCount: number;
  badges: string[];
  languages: string[];
  emergencyContact?: EmergencyContact;
  preferences?: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface Location {
  id: string;
  profileId: string;
  latitude: number;
  longitude: number;
  address?: string;
  city: string;
  state?: string;
  country: string;
  zipCode?: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface EmergencyContact {
  id: string;
  profileId: string;
  name: string;
  phone: string;
  relationship: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  id: string;
  profileId: string;
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  maxDistance: number;
  preferredLanguages: string[];
  workingHours?: WorkingHours;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationSettings {
  push: boolean;
  email: boolean;
  sms: boolean;
  newRequests: boolean;
  messages: boolean;
  reviews: boolean;
  updates: boolean;
}

export interface PrivacySettings {
  showLocation: boolean;
  showPhone: boolean;
  showEmail: boolean;
  publicProfile: boolean;
  onlyVerifiedUsers: boolean;
}

export interface WorkingHours {
  monday?: DaySchedule;
  tuesday?: DaySchedule;
  wednesday?: DaySchedule;
  thursday?: DaySchedule;
  friday?: DaySchedule;
  saturday?: DaySchedule;
  sunday?: DaySchedule;
}

export interface DaySchedule {
  startTime: string; // Format: "HH:MM"
  endTime: string;   // Format: "HH:MM"
  available: boolean;
}

// Request Types
export interface RequestLocation {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  state?: string;
  country: string;
}

export interface HelpRequest {
  id: string;
  userId: string;
  volunteerId?: string;
  title: string;
  description: string;
  category: HelpCategory;
  priority: Priority;
  status: RequestStatus;
  location: RequestLocation;
  estimatedDuration?: number;
  scheduledAt?: Date;
  completedAt?: Date;
  images: string[];
  requirements: string[];
  budget?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  helpRequestId: string;
  senderId: string;
  receiverId: string;
  content: string;
  messageType: MessageType;
  readAt?: Date;
  attachments: string[];
  createdAt: Date;
}

export interface Review {
  id: string;
  helpRequestId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number; // 1-5 stars
  comment?: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Volunteer-specific Types
export interface Volunteer {
  id: string;
  clerkId: string;
  profile: VolunteerProfile;
  distance?: number; // Distance from user in km
}

export interface VolunteerProfile {
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  skills: string[];
  rating?: number;
  reviewCount: number;
  isAvailable: boolean;
  location?: {
    latitude: number;
    longitude: number;
    city: string;
    country: string;
  };
}

// Review Types
export interface Review {
  id: string;
  rating: number;
  comment?: string;
  reviewerName: string;
  createdAt: Date;
}

export interface VolunteerStats {
  totalRequests: number;
  completedRequests: number;
  averageRating: number;
  totalHours: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Form Types
export interface SignUpForm {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
}

export interface SignInForm {
  email: string;
  password: string;
}

export interface HelpRequestForm {
  title: string;
  description: string;
  category: HelpCategory;
  priority: Priority;
  estimatedDuration?: number;
  scheduledAt?: Date;
  requirements: string[];
  budget?: number;
}

export interface ProfileUpdateForm {
  firstName: string;
  lastName: string;
  bio?: string;
  phoneNumber?: string;
  skills: string[];
  needs: string[];
  languages: string[];
}

// Map Types
export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
  type: 'user' | 'volunteer' | 'request';
  data?: any;
}

export interface MapRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

// Navigation Types
export type RootStackParamList = {
  '(tabs)': undefined;
  '(auth)': undefined;
  modal: undefined;
};

export type TabParamList = {
  profile: undefined;
  maps: undefined;
  settings: undefined;
  chatbot: undefined;
};

export type AuthParamList = {
  'sign-in': undefined;
  'sign-up': undefined;
  'forgot-password': undefined;
};

// Utility Types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Timestamps = {
  createdAt: Date;
  updatedAt: Date;
};