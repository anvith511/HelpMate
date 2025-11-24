import { Review, User, UserRole, VolunteerStats } from '@/src/types';
import { apiClient, ApiResponse, PaginatedResponse, PaginationParams } from './api';

export interface SignUpData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
}

export interface SignInData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  phone?: string;
  bio?: string;
  skills?: string[];
  avatar?: string;
  preferences?: {
    notifications?: {
      push?: boolean;
      email?: boolean;
      sms?: boolean;
    };
    privacy?: {
      showPhone?: boolean;
      showEmail?: boolean;
      showLocation?: boolean;
    };
  };
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  newPassword: string;
}

class UserService {
  /**
   * Authentication methods
   */
  async signUp(data: SignUpData): Promise<ApiResponse<AuthResponse>> {
    const response = await apiClient.post<AuthResponse>('/auth/signup', data);
    
    if (response.success && response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  async signIn(data: SignInData): Promise<ApiResponse<AuthResponse>> {
    const response = await apiClient.post<AuthResponse>('/auth/signin', data);
    
    if (response.success && response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  async signOut(): Promise<ApiResponse<void>> {
    const response = await apiClient.post<void>('/auth/signout');
    apiClient.clearAuthToken();
    return response;
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<AuthResponse>> {
    const response = await apiClient.post<AuthResponse>('/auth/refresh', {
      refreshToken,
    });
    
    if (response.success && response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  async forgotPassword(data: ForgotPasswordData): Promise<ApiResponse<void>> {
    return apiClient.post<void>('/auth/forgot-password', data);
  }

  async resetPassword(data: ResetPasswordData): Promise<ApiResponse<void>> {
    return apiClient.post<void>('/auth/reset-password', data);
  }

  /**
   * Profile management methods
   */
  async getCurrentUser(): Promise<ApiResponse<User>> {
    return apiClient.get<User>('/users/me');
  }

  async updateProfile(data: UpdateProfileData): Promise<ApiResponse<User>> {
    return apiClient.patch<User>('/users/me', data);
  }

  async updateAvailability(availability: 'available' | 'busy' | 'offline'): Promise<ApiResponse<User>> {
    return apiClient.patch<User>('/users/me/availability', { availability });
  }

  async changePassword(data: ChangePasswordData): Promise<ApiResponse<void>> {
    return apiClient.patch<void>('/users/me/password', data);
  }

  async uploadAvatar(imageUri: string, fileName?: string): Promise<ApiResponse<{ url: string }>> {
    const formData = new FormData();
    formData.append('avatar', {
      uri: imageUri,
      type: 'image/jpeg',
      name: fileName || 'avatar.jpg',
    } as any);
    
    return apiClient.post<{ url: string }>('/users/me/avatar', formData);
  }

  async deleteAccount(): Promise<ApiResponse<void>> {
    return apiClient.delete<void>('/users/me');
  }

  /**
   * User lookup methods
   */
  async getUserById(userId: string): Promise<ApiResponse<User>> {
    return apiClient.get<User>(`/users/${userId}`);
  }

  async searchUsers(params: {
    query?: string;
    role?: UserRole;
    skills?: string[];
    location?: {
      latitude: number;
      longitude: number;
      radius: number; // in kilometers
    };
  } & PaginationParams): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<User[]>('/users/search', params);
    return response as PaginatedResponse<User>;
  }

  /**
   * Volunteer-specific methods
   */
  async getVolunteers(params: {
    skills?: string[];
    availability?: 'available' | 'busy' | 'offline';
    location?: {
      latitude: number;
      longitude: number;
      radius: number;
    };
  } & PaginationParams): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<User[]>('/volunteers', params);
    return response as PaginatedResponse<User>;
  }

  async updateVolunteerAvailability(availability: 'available' | 'busy' | 'offline'): Promise<ApiResponse<User>> {
    return apiClient.patch<User>('/volunteers/me/availability', { availability });
  }

  async getVolunteerStats(): Promise<ApiResponse<VolunteerStats>> {
    return apiClient.get<VolunteerStats>('/volunteers/me/stats');
  }

  /**
   * Review and rating methods
   */
  async submitReview(targetUserId: string, data: {
    rating: number;
    comment?: string;
    helpRequestId: string;
  }): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/users/${targetUserId}/reviews`, data);
  }

  async getUserReviews(userId: string, params?: PaginationParams): Promise<PaginatedResponse<Review>> {
    const response = await apiClient.get<Review[]>(`/users/${userId}/reviews`, params);
    return response as PaginatedResponse<Review>;
  }

  /**
   * Block and report methods
   */
  async blockUser(userId: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/users/${userId}/block`);
  }

  async unblockUser(userId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/users/${userId}/block`);
  }

  async reportUser(userId: string, data: {
    reason: string;
    description?: string;
  }): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/users/${userId}/report`, data);
  }

  async getBlockedUsers(): Promise<ApiResponse<User[]>> {
    return apiClient.get<User[]>('/users/me/blocked');
  }
}

export const userService = new UserService();