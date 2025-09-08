export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
}

export interface ChatResponse {
  response: string;
  sessionId: string;
  metadata: {
    provider: string;
    timestamp: string;
  };
}

export interface SessionResponse {
  sessionId: string;
  status: string;
}

export interface SessionListResponse {
  sessions: SessionInfo[];
}

export interface SessionInfo {
  sessionId: string;
  provider: string;
  createdAt: Date;
  status: 'active' | 'inactive';
}
