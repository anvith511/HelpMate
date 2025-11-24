import { apiClient, ApiResponse, PaginatedResponse, PaginationParams } from './api';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'image' | 'file' | 'location' | 'system';
  metadata?: {
    fileName?: string;
    fileSize?: number;
    imageUrl?: string;
    location?: {
      latitude: number;
      longitude: number;
      address?: string;
    };
  };
  createdAt: string;
  updatedAt: string;
  readAt?: string;
  edited?: boolean;
  editedAt?: string;
}

export interface Conversation {
  id: string;
  helpRequestId?: string;
  participants: {
    id: string;
    name: string;
    avatar?: string;
    role: 'user' | 'volunteer';
  }[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageData {
  conversationId: string;
  content: string;
  type?: 'text' | 'image' | 'file' | 'location';
  metadata?: Message['metadata'];
}

export interface CreateConversationData {
  participantId: string;
  helpRequestId?: string;
  initialMessage?: string;
}

class MessagingService {
  /**
   * Conversation management
   */
  async getConversations(params?: PaginationParams): Promise<PaginatedResponse<Conversation>> {
    return apiClient.get<Conversation[]>('/conversations', params) as Promise<PaginatedResponse<Conversation>>;
  }

  async getConversationById(conversationId: string): Promise<ApiResponse<Conversation>> {
    return apiClient.get<Conversation>(`/conversations/${conversationId}`);
  }

  async createConversation(data: CreateConversationData): Promise<ApiResponse<Conversation>> {
    return apiClient.post<Conversation>('/conversations', data);
  }

  async deleteConversation(conversationId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/conversations/${conversationId}`);
  }

  /**
   * Message management
   */
  async getMessages(
    conversationId: string,
    params?: PaginationParams & {
      before?: string; // message ID for pagination
      after?: string;
    }
  ): Promise<PaginatedResponse<Message>> {
    return apiClient.get<Message[]>(`/conversations/${conversationId}/messages`, params) as Promise<PaginatedResponse<Message>>;
  }

  async sendMessage(data: SendMessageData): Promise<ApiResponse<Message>> {
    return apiClient.post<Message>(`/conversations/${data.conversationId}/messages`, {
      content: data.content,
      type: data.type || 'text',
      metadata: data.metadata,
    });
  }

  async editMessage(
    conversationId: string,
    messageId: string,
    content: string
  ): Promise<ApiResponse<Message>> {
    return apiClient.patch<Message>(
      `/conversations/${conversationId}/messages/${messageId}`,
      { content }
    );
  }

  async deleteMessage(
    conversationId: string,
    messageId: string
  ): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(
      `/conversations/${conversationId}/messages/${messageId}`
    );
  }

  /**
   * Message status and reading
   */
  async markMessageAsRead(
    conversationId: string,
    messageId: string
  ): Promise<ApiResponse<void>> {
    return apiClient.post<void>(
      `/conversations/${conversationId}/messages/${messageId}/read`
    );
  }

  async markConversationAsRead(conversationId: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/conversations/${conversationId}/read`);
  }

  async getUnreadCount(): Promise<ApiResponse<{ total: number; byConversation: Record<string, number> }>> {
    return apiClient.get<any>('/conversations/unread-count');
  }

  /**
   * File and media handling
   */
  async uploadFile(
    conversationId: string,
    file: File | Blob,
    type: 'image' | 'file'
  ): Promise<ApiResponse<{ url: string; fileName?: string; fileSize?: number }>> {
    const formData = new FormData();
    formData.append('file', file as any);
    formData.append('type', type);

    return apiClient.post<any>(
      `/conversations/${conversationId}/upload`,
      formData
    );
  }

  async sendImage(
    conversationId: string,
    imageFile: File | Blob,
    caption?: string
  ): Promise<ApiResponse<Message>> {
    // First upload the image
    const uploadResponse = await this.uploadFile(conversationId, imageFile, 'image');
    
    if (!uploadResponse.success) {
      throw new Error('Failed to upload image');
    }

    // Then send message with image
    return this.sendMessage({
      conversationId,
      content: caption || '',
      type: 'image',
      metadata: {
        imageUrl: uploadResponse.data.url,
        fileSize: uploadResponse.data.fileSize,
      },
    });
  }

  async sendFile(
    conversationId: string,
    file: File | Blob,
    fileName: string
  ): Promise<ApiResponse<Message>> {
    // First upload the file
    const uploadResponse = await this.uploadFile(conversationId, file, 'file');
    
    if (!uploadResponse.success) {
      throw new Error('Failed to upload file');
    }

    // Then send message with file
    return this.sendMessage({
      conversationId,
      content: fileName,
      type: 'file',
      metadata: {
        fileName: uploadResponse.data.fileName || fileName,
        fileSize: uploadResponse.data.fileSize,
      },
    });
  }

  async sendLocation(
    conversationId: string,
    latitude: number,
    longitude: number,
    address?: string
  ): Promise<ApiResponse<Message>> {
    return this.sendMessage({
      conversationId,
      content: address || `Location: ${latitude}, ${longitude}`,
      type: 'location',
      metadata: {
        location: {
          latitude,
          longitude,
          address,
        },
      },
    });
  }

  /**
   * Search and filtering
   */
  async searchMessages(
    conversationId: string,
    query: string,
    params?: PaginationParams
  ): Promise<PaginatedResponse<Message>> {
    return apiClient.get<Message[]>(
      `/conversations/${conversationId}/messages/search`,
      { q: query, ...params }
    ) as Promise<PaginatedResponse<Message>>;
  }

  async searchConversations(
    query: string,
    params?: PaginationParams
  ): Promise<PaginatedResponse<Conversation>> {
    return apiClient.get<Conversation[]>('/conversations/search', {
      q: query,
      ...params,
    }) as Promise<PaginatedResponse<Conversation>>;
  }

  /**
   * Conversation settings and privacy
   */
  async muteConversation(
    conversationId: string,
    duration?: number // in minutes, undefined for indefinite
  ): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/conversations/${conversationId}/mute`, {
      duration,
    });
  }

  async unmuteConversation(conversationId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/conversations/${conversationId}/mute`);
  }

  async blockParticipant(
    conversationId: string,
    participantId: string
  ): Promise<ApiResponse<void>> {
    return apiClient.post<void>(
      `/conversations/${conversationId}/block/${participantId}`
    );
  }

  async reportConversation(
    conversationId: string,
    reason: string,
    description?: string
  ): Promise<ApiResponse<void>> {
    return apiClient.post<void>(`/conversations/${conversationId}/report`, {
      reason,
      description,
    });
  }

  /**
   * Real-time connection helpers (for WebSocket integration)
   */
  getConversationChannel(conversationId: string): string {
    return `conversation:${conversationId}`;
  }

  getUserChannel(userId: string): string {
    return `user:${userId}`;
  }

  /**
   * Typing indicators
   */
  async sendTypingIndicator(conversationId: string): Promise<void> {
    // This would typically be handled by WebSocket, but included for completeness
    try {
      await apiClient.post<void>(`/conversations/${conversationId}/typing`);
    } catch (error) {
      // Silently fail for typing indicators
      console.warn('Failed to send typing indicator:', error);
    }
  }

  async stopTypingIndicator(conversationId: string): Promise<void> {
    try {
      await apiClient.delete<void>(`/conversations/${conversationId}/typing`);
    } catch (error) {
      // Silently fail for typing indicators
      console.warn('Failed to stop typing indicator:', error);
    }
  }
}

export const messagingService = new MessagingService();