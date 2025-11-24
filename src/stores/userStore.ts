import { Profile, User } from '@/src/types';
import type { UserResource as ClerkUser } from '@clerk/types';
import { create } from 'zustand';

// User Store Interface
interface UserState {
  // State
  user: User | null;
  clerkUser: ClerkUser | null;
  profile: Profile | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User) => void;
  setClerkUser: (clerkUser: ClerkUser) => void;
  setProfile: (profile: Profile) => void;
  updateProfile: (updates: Partial<Profile>) => void;
  clearUser: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Computed
  isVolunteer: () => boolean;
  isUser: () => boolean;
  fullName: () => string;
}

// User Store Implementation
export const useUserStore = create<UserState>((set, get) => ({
  // Initial State
  user: null,
  clerkUser: null,
  profile: null,
  isLoading: false,
  error: null,
  
  // Actions
  setUser: (user: User) => {
    set({ user, error: null });
  },
  
  setClerkUser: (clerkUser: ClerkUser) => {
    set({ clerkUser });
  },
  
  setProfile: (profile: Profile) => {
    set({ profile, error: null });
  },
  
  updateProfile: (updates: Partial<Profile>) => {
    const currentProfile = get().profile;
    if (currentProfile) {
      set({
        profile: {
          ...currentProfile,
          ...updates,
          updatedAt: new Date(),
        },
      });
    }
  },
  
  clearUser: () => {
    set({
      user: null,
      clerkUser: null,
      profile: null,
      error: null,
    });
  },
  
  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },
  
  setError: (error: string | null) => {
    set({ error });
  },
  
  // Computed
  isVolunteer: () => {
    const { user } = get();
    return user?.role === 'VOLUNTEER';
  },
  
  isUser: () => {
    const { user } = get();
    return user?.role === 'USER';
  },
  
  fullName: () => {
    const { profile } = get();
    if (!profile) return '';
    return `${profile.firstName} ${profile.lastName}`.trim();
  },
}));