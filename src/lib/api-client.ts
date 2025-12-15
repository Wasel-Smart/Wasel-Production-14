import { APP_CONFIG, ERROR_CODES } from './constants';
import type { ApiResponse, ApiError } from '../types';

// Enhanced API client with proper error handling, retries, and security
export class ApiClient {
  private baseURL: string;
  private timeout: number;
  private maxRetries: number;
  private authToken: string | null = null;

  constructor(baseURL: string = '') {
    this.baseURL = baseURL;
    this.timeout = APP_CONFIG.API_TIMEOUT;
    this.maxRetries = APP_CONFIG.MAX_RETRY_ATTEMPTS;
  }

  setAuthToken(token: string | null): void {
    this.authToken = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    retryCount = 0
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
        ...(this.authToken && { Authorization: `Bearer ${this.authToken}` }),
      },
      signal: AbortSignal.timeout(this.timeout),
    };

    try {
      const response = await fetch(url, config);
      
      // Handle rate limiting
      if (response.status === 429) {
        const retryAfter = response.headers.get('Retry-After');
        const delay = retryAfter ? parseInt(retryAfter) * 1000 : 1000;
        
        if (retryCount < this.maxRetries) {
          await this.delay(delay);
          return this.request<T>(endpoint, options, retryCount + 1);
        }
        
        return {
          success: false,
          error: {
            code: ERROR_CODES.RATE_LIMIT_ERROR,
            message: 'Too many requests. Please try again later.',
          },
        };
      }

      // Handle server errors with retry
      if (response.status >= 500 && retryCount < this.maxRetries) {
        await this.delay(Math.pow(2, retryCount) * 1000); // Exponential backoff
        return this.request<T>(endpoint, options, retryCount + 1);
      }

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: {
            code: this.getErrorCode(response.status),
            message: data.message || 'An error occurred',
            details: data.details,
          },
        };
      }

      return {
        success: true,
        data: data.data || data,
        meta: data.meta,
      };
    } catch (error) {
      // Network or timeout error
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return {
            success: false,
            error: {
              code: ERROR_CODES.NETWORK_ERROR,
              message: 'Request timeout. Please check your connection.',
            },
          };
        }

        // Retry on network errors
        if (retryCount < this.maxRetries) {
          await this.delay(Math.pow(2, retryCount) * 1000);
          return this.request<T>(endpoint, options, retryCount + 1);
        }
      }

      return {
        success: false,
        error: {
          code: ERROR_CODES.NETWORK_ERROR,
          message: 'Network error. Please check your connection.',
        },
      };
    }
  }

  private getErrorCode(status: number): string {
    switch (status) {
      case 400:
        return ERROR_CODES.VALIDATION_ERROR;
      case 401:
        return ERROR_CODES.AUTHENTICATION_ERROR;
      case 403:
        return ERROR_CODES.AUTHORIZATION_ERROR;
      case 404:
        return ERROR_CODES.NOT_FOUND;
      case 429:
        return ERROR_CODES.RATE_LIMIT_ERROR;
      default:
        return ERROR_CODES.SERVER_ERROR;
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // HTTP Methods
  async get<T>(endpoint: string, params?: Record<string, string>): Promise<ApiResponse<T>> {
    const url = params ? `${endpoint}?${new URLSearchParams(params)}` : endpoint;
    return this.request<T>(url, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async patch<T>(endpoint: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // File upload with progress
  async uploadFile<T>(
    endpoint: string,
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<ApiResponse<T>> {
    return new Promise((resolve) => {
      const formData = new FormData();
      formData.append('file', file);

      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable && onProgress) {
          const progress = (event.loaded / event.total) * 100;
          onProgress(progress);
        }
      });

      xhr.addEventListener('load', () => {
        try {
          const response = JSON.parse(xhr.responseText);
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve({ success: true, data: response.data || response });
          } else {
            resolve({
              success: false,
              error: {
                code: this.getErrorCode(xhr.status),
                message: response.message || 'Upload failed',
              },
            });
          }
        } catch {
          resolve({
            success: false,
            error: {
              code: ERROR_CODES.SERVER_ERROR,
              message: 'Invalid server response',
            },
          });
        }
      });

      xhr.addEventListener('error', () => {
        resolve({
          success: false,
          error: {
            code: ERROR_CODES.NETWORK_ERROR,
            message: 'Upload failed. Please check your connection.',
          },
        });
      });

      xhr.open('POST', `${this.baseURL}${endpoint}`);
      if (this.authToken) {
        xhr.setRequestHeader('Authorization', `Bearer ${this.authToken}`);
      }
      xhr.send(formData);
    });
  }
}

// Singleton instance
export const apiClient = new ApiClient();