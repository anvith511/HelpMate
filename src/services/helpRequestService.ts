import { HelpRequest, RequestStatus } from '@/src/types';
import { apiClient, ApiResponse, PaginatedResponse, PaginationParams } from './api';

export interface CreateHelpRequestData {
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  scheduledFor?: Date;
  estimatedDuration?: number; // in minutes
  skillsNeeded?: string[];
  maxVolunteers?: number;
}

export interface UpdateHelpRequestData {
  title?: string;
  description?: string;
  category?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  scheduledFor?: Date;
  estimatedDuration?: number;
  skillsNeeded?: string[];
  maxVolunteers?: number;
}

export interface HelpRequestFilters {
  category?: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  status?: RequestStatus;
  skillsNeeded?: string[];
  location?: {
    latitude: number;
    longitude: number;
    radius: number; // in kilometers
  };
  dateRange?: {
    from: Date;
    to: Date;
  };
}

class HelpRequestService {
  /**
   * Create and manage help requests
   */
  async createHelpRequest(data: CreateHelpRequestData): Promise<ApiResponse<HelpRequest>> {
    return apiClient.post<HelpRequest>('/help-requests', data);
  }

  async updateHelpRequest(
    requestId: string, 
    data: UpdateHelpRequestData
  ): Promise<ApiResponse<HelpRequest>> {
    return apiClient.patch<HelpRequest>(`/help-requests/${requestId}`, data);
  }

  async deleteHelpRequest(requestId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/help-requests/${requestId}`);
  }

  /**
   * Browse and search help requests
   */
  async getHelpRequests(
    filters?: HelpRequestFilters & PaginationParams
  ): Promise<PaginatedResponse<HelpRequest>> {
    return apiClient.get<HelpRequest[]>('/help-requests', filters) as Promise<PaginatedResponse<HelpRequest>>;
  }

  async getHelpRequestById(requestId: string): Promise<ApiResponse<HelpRequest>> {
    return apiClient.get<HelpRequest>(`/help-requests/${requestId}`);
  }

  async searchHelpRequests(
    query: string,
    filters?: HelpRequestFilters & PaginationParams
  ): Promise<PaginatedResponse<HelpRequest>> {
    return apiClient.get<HelpRequest[]>('/help-requests/search', {
      q: query,
      ...filters,
    }) as Promise<PaginatedResponse<HelpRequest>>;
  }

  /**
   * My help requests (as requester)
   */
  async getMyHelpRequests(
    status?: RequestStatus,
    params?: PaginationParams
  ): Promise<PaginatedResponse<HelpRequest>> {
    return apiClient.get<HelpRequest[]>('/help-requests/my-requests', {
      status,
      ...params,
    }) as Promise<PaginatedResponse<HelpRequest>>;
  }

  /**
   * Volunteer actions on help requests
   */
  async acceptHelpRequest(requestId: string, message?: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/help-requests/${requestId}/accept`, {
      message,
    });
  }

  async declineHelpRequest(requestId: string, reason?: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/help-requests/${requestId}/decline`, {
      reason,
    });
  }

  async getAcceptedRequests(
    status?: 'accepted' | 'in_progress' | 'completed',
    params?: PaginationParams
  ): Promise<PaginatedResponse<HelpRequest>> {
    return apiClient.get<HelpRequest[]>('/help-requests/my-accepted', {
      status,
      ...params,
    }) as Promise<PaginatedResponse<HelpRequest>>;
  }

  /**
   * Status management
   */
  async updateRequestStatus(
    requestId: string, 
    status: RequestStatus,
    note?: string
  ): Promise<ApiResponse<HelpRequest>> {
    return apiClient.patch<HelpRequest>(`/help-requests/${requestId}/status`, {
      status,
      note,
    });
  }

  async markAsInProgress(requestId: string): Promise<ApiResponse<HelpRequest>> {
    return this.updateRequestStatus(requestId, 'in_progress');
  }

  async markAsCompleted(requestId: string, completionNote?: string): Promise<ApiResponse<HelpRequest>> {
    return this.updateRequestStatus(requestId, 'completed', completionNote);
  }

  async cancelRequest(requestId: string, reason?: string): Promise<ApiResponse<HelpRequest>> {
    return this.updateRequestStatus(requestId, 'cancelled', reason);
  }

  /**
   * Location-based queries
   */
  async getHelpRequestsNearLocation(
    latitude: number,
    longitude: number,
    radius: number = 10, // km
    filters?: Omit<HelpRequestFilters, 'location'> & PaginationParams
  ): Promise<PaginatedResponse<HelpRequest>> {
    return apiClient.get<HelpRequest[]>('/help-requests/nearby', {
      lat: latitude,
      lng: longitude,
      radius,
      ...filters,
    }) as Promise<PaginatedResponse<HelpRequest>>;
  }

  /**
   * Categories and metadata
   */
  async getCategories(): Promise<ApiResponse<string[]>> {
    return apiClient.get<string[]>('/help-requests/categories');
  }

  async getPopularSkills(): Promise<ApiResponse<string[]>> {
    return apiClient.get<string[]>('/help-requests/popular-skills');
  }

  /**
   * Statistics and analytics
   */
  async getRequestStats(): Promise<ApiResponse<{
    totalRequests: number;
    activeRequests: number;
    completedRequests: number;
    averageResponseTime: number; // in minutes
    completionRate: number; // percentage
  }>> {
    return apiClient.get<any>('/help-requests/stats');
  }

  async getRequestHistory(
    params?: PaginationParams & {
      role?: 'requester' | 'volunteer';
      status?: RequestStatus;
    }
  ): Promise<PaginatedResponse<HelpRequest>> {
    return apiClient.get<HelpRequest[]>('/help-requests/history', params) as Promise<PaginatedResponse<HelpRequest>>;
  }

  /**
   * Emergency and urgent requests
   */
  async getUrgentRequests(
    location?: {
      latitude: number;
      longitude: number;
      radius: number;
    },
    params?: PaginationParams
  ): Promise<PaginatedResponse<HelpRequest>> {
    return apiClient.get<HelpRequest[]>('/help-requests/urgent', {
      ...location,
      ...params,
    }) as Promise<PaginatedResponse<HelpRequest>>;
  }

  async reportEmergency(data: {
    requestId: string;
    emergencyType: 'medical' | 'safety' | 'urgent_help';
    description: string;
    location: {
      latitude: number;
      longitude: number;
    };
  }): Promise<ApiResponse<void>> {
    return apiClient.post<void>('/help-requests/emergency', data);
  }
}

export const helpRequestService = new HelpRequestService();