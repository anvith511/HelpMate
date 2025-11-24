import { create } from 'zustand';
import { Location } from './userStore';
import { HelpRequest, RequestStatus } from './volunteersStore';

// App-wide state interface
interface AppState {
  // Location state
  userLocation: Location | null;
  locationPermission: 'granted' | 'denied' | 'undetermined';
  
  // Help requests state
  userHelpRequests: HelpRequest[];
  acceptedRequests: HelpRequest[]; // For volunteers
  
  // UI state
  isOnline: boolean;
  isDarkMode: boolean;
  activeTab: string;
  
  // Loading states
  loadingStates: {
    location: boolean;
    helpRequests: boolean;
    volunteers: boolean;
  };
  
  // Actions
  setUserLocation: (location: Location | null) => void;
  setLocationPermission: (permission: 'granted' | 'denied' | 'undetermined') => void;
  setUserHelpRequests: (requests: HelpRequest[]) => void;
  setAcceptedRequests: (requests: HelpRequest[]) => void;
  updateHelpRequestStatus: (requestId: string, status: RequestStatus) => void;
  addHelpRequest: (request: HelpRequest) => void;
  setOnlineStatus: (isOnline: boolean) => void;
  setDarkMode: (isDarkMode: boolean) => void;
  setActiveTab: (tab: string) => void;
  setLoadingState: (key: keyof AppState['loadingStates'], loading: boolean) => void;
  resetApp: () => void;
}

// App Store Implementation
export const useAppStore = create<AppState>((set, get) => ({
  // Initial State
  userLocation: null,
  locationPermission: 'undetermined',
  userHelpRequests: [],
  acceptedRequests: [],
  isOnline: true,
  isDarkMode: false,
  activeTab: 'maps',
  loadingStates: {
    location: false,
    helpRequests: false,
    volunteers: false,
  },
  
  // Actions
  setUserLocation: (location: Location | null) => {
    set({ userLocation: location });
  },
  
  setLocationPermission: (permission: 'granted' | 'denied' | 'undetermined') => {
    set({ locationPermission: permission });
  },
  
  setUserHelpRequests: (requests: HelpRequest[]) => {
    set({ userHelpRequests: requests });
  },
  
  setAcceptedRequests: (requests: HelpRequest[]) => {
    set({ acceptedRequests: requests });
  },
  
  updateHelpRequestStatus: (requestId: string, status: RequestStatus) => {
    const { userHelpRequests, acceptedRequests } = get();
    
    const updateRequest = (req: HelpRequest) =>
      req.id === requestId ? { ...req, status, updatedAt: new Date() } : req;
    
    set({
      userHelpRequests: userHelpRequests.map(updateRequest),
      acceptedRequests: acceptedRequests.map(updateRequest),
    });
  },
  
  addHelpRequest: (request: HelpRequest) => {
    const { userHelpRequests } = get();
    set({
      userHelpRequests: [request, ...userHelpRequests],
    });
  },
  
  setOnlineStatus: (isOnline: boolean) => {
    set({ isOnline });
  },
  
  setDarkMode: (isDarkMode: boolean) => {
    set({ isDarkMode });
  },
  
  setActiveTab: (activeTab: string) => {
    set({ activeTab });
  },
  
  setLoadingState: (key: keyof AppState['loadingStates'], loading: boolean) => {
    const { loadingStates } = get();
    set({
      loadingStates: {
        ...loadingStates,
        [key]: loading,
      },
    });
  },
  
  resetApp: () => {
    set({
      userLocation: null,
      locationPermission: 'undetermined',
      userHelpRequests: [],
      acceptedRequests: [],
      isOnline: true,
      isDarkMode: false,
      activeTab: 'maps',
      loadingStates: {
        location: false,
        helpRequests: false,
        volunteers: false,
      },
    });
  },
}));