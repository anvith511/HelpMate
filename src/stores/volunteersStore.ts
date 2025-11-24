import { create } from 'zustand';

// Help Request Types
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
export type RequestStatus = 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED';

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

export interface Volunteer {
  id: string;
  clerkId: string;
  profile: {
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
  };
  distance?: number; // Distance from user in km
}

// Volunteers Store Interface
interface VolunteersState {
  // State
  volunteers: Volunteer[];
  nearbyVolunteers: Volunteer[];
  selectedVolunteer: Volunteer | null;
  isLoading: boolean;
  error: string | null;
  searchFilters: {
    category?: HelpCategory;
    maxDistance: number;
    minRating?: number;
    isAvailable: boolean;
  };
  
  // Actions
  setVolunteers: (volunteers: Volunteer[]) => void;
  setNearbyVolunteers: (volunteers: Volunteer[]) => void;
  setSelectedVolunteer: (volunteer: Volunteer | null) => void;
  updateVolunteerAvailability: (volunteerId: string, isAvailable: boolean) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchFilters: (filters: Partial<VolunteersState['searchFilters']>) => void;
  clearVolunteers: () => void;
}

// Volunteers Store Implementation
export const useVolunteersStore = create<VolunteersState>((set, get) => ({
  // Initial State
  volunteers: [],
  nearbyVolunteers: [],
  selectedVolunteer: null,
  isLoading: false,
  error: null,
  searchFilters: {
    maxDistance: 10,
    isAvailable: true,
  },
  
  // Actions
  setVolunteers: (volunteers: Volunteer[]) => {
    set({ volunteers, error: null });
  },
  
  setNearbyVolunteers: (volunteers: Volunteer[]) => {
    set({ nearbyVolunteers: volunteers });
  },
  
  setSelectedVolunteer: (volunteer: Volunteer | null) => {
    set({ selectedVolunteer: volunteer });
  },
  
  updateVolunteerAvailability: (volunteerId: string, isAvailable: boolean) => {
    const { volunteers, nearbyVolunteers } = get();
    
    const updateVolunteer = (vol: Volunteer) =>
      vol.id === volunteerId
        ? { ...vol, profile: { ...vol.profile, isAvailable } }
        : vol;
    
    set({
      volunteers: volunteers.map(updateVolunteer),
      nearbyVolunteers: nearbyVolunteers.map(updateVolunteer),
    });
  },
  
  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },
  
  setError: (error: string | null) => {
    set({ error });
  },
  
  setSearchFilters: (filters) => {
    const currentFilters = get().searchFilters;
    set({
      searchFilters: { ...currentFilters, ...filters },
    });
  },
  
  clearVolunteers: () => {
    set({
      volunteers: [],
      nearbyVolunteers: [],
      selectedVolunteer: null,
      error: null,
    });
  },
}));