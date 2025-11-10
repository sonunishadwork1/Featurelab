/**
 * Authentication API service
 * All API calls for auth flow
 * Injectable for testing (pass custom API client)
 */

import type { SignupFormData, LoginFormData, AuthResponse, AuthError } from '../types/auth.types';

/** API client interface for dependency injection */
export interface ApiClient {
  post<T>(endpoint: string, data: unknown): Promise<T>;
}

/** Default API base URL - should come from env */
const API_BASE_URL = process.env.API_BASE_URL || 'https://api.example.com';

/** Network timeout in ms */
const TIMEOUT_MS = 15000;

/**
 * Create default fetch-based API client
 */
export const createApiClient = (): ApiClient => {
  return {
    async post<T>(endpoint: string, data: unknown): Promise<T> {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

      try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(data),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw {
            code: response.status === 401 ? 'INVALID_CREDENTIALS' : 'UNKNOWN',
            message: errorData.message || `Request failed with status ${response.status}`,
            details: errorData.details,
          } as AuthError;
        }

        return (await response.json()) as T;
      } catch (error) {
        clearTimeout(timeoutId);

        if (error instanceof Error) {
          if (error.name === 'AbortError') {
            throw {
              code: 'NETWORK_ERROR',
              message: 'Request timed out',
            } as AuthError;
          }

          throw {
            code: 'NETWORK_ERROR',
            message: error.message,
          } as AuthError;
        }

        throw error;
      }
    },
  };
};

/**
 * Auth service factory
 * Allows injecting custom API client for testing
 */
export const createAuthService = (apiClient: ApiClient = createApiClient()) => {
  /**
   * Sign up new user
   * @throws {AuthError}
   */
  const signup = async (data: SignupFormData): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/signup', {
        name: data.name,
        emailOrPhone: data.emailOrPhone,
        password: data.password,
      });

      return response;
    } catch (error) {
      // Re-map common errors
      if ((error as AuthError).code === 'UNKNOWN') {
        const authError = error as AuthError;
        if (authError.message.includes('already exists')) {
          throw {
            code: 'USER_EXISTS',
            message: 'An account with this email or phone already exists',
          } as AuthError;
        }
      }

      throw error;
    }
  };

  /**
   * Log in existing user
   * @throws {AuthError}
   */
  const login = async (data: LoginFormData): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', {
        email: data.email,
        password: data.password,
      });

      return response;
    } catch (error) {
      throw error;
    }
  };

  /**
   * Request password reset
   * @throws {AuthError}
   */
  const forgotPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await apiClient.post<{ success: boolean; message: string }>(
        '/auth/forgot-password',
        { email }
      );

      return response;
    } catch (error) {
      throw error;
    }
  };

  return {
    signup,
    login,
    forgotPassword,
  };
};

/** Default auth service instance */
export const authService = createAuthService();
