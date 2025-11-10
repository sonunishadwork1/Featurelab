/**
 * Secure storage service for sensitive data (tokens, credentials)
 * Uses platform secure storage (Keychain on iOS, Keystore on Android)
 * 
 * SECURITY: Never store tokens in AsyncStorage
 * 
 * Dependencies:
 * - expo-secure-store OR react-native-keychain
 * 
 * For this implementation we'll use a mock interface that should be replaced
 * with actual secure storage implementation based on your RN setup
 */

/** Secure storage interface */
interface SecureStorage {
  setItem(key: string, value: string): Promise<void>;
  getItem(key: string): Promise<string | null>;
  removeItem(key: string): Promise<void>;
}

/**
 * Mock secure storage for development
 * REPLACE WITH: expo-secure-store or react-native-keychain in production
 */
class MockSecureStorage implements SecureStorage {
  private storage = new Map<string, string>();

  async setItem(key: string, value: string): Promise<void> {
    this.storage.set(key, value);
    console.warn('[SecureStorage] Using mock implementation - replace in production');
  }

  async getItem(key: string): Promise<string | null> {
    return this.storage.get(key) ?? null;
  }

  async removeItem(key: string): Promise<void> {
    this.storage.delete(key);
  }
}

/** Storage keys */
const KEYS = {
  ACCESS_TOKEN: 'auth.accessToken',
  REFRESH_TOKEN: 'auth.refreshToken',
  USER_DATA: 'auth.userData',
} as const;

/**
 * Secure storage service singleton
 */
class SecureStorageService {
  private storage: SecureStorage;

  constructor(storage: SecureStorage = new MockSecureStorage()) {
    this.storage = storage;
  }

  /**
   * Store access token securely
   */
  async setAccessToken(token: string): Promise<void> {
    await this.storage.setItem(KEYS.ACCESS_TOKEN, token);
  }

  /**
   * Retrieve access token
   */
  async getAccessToken(): Promise<string | null> {
    return await this.storage.getItem(KEYS.ACCESS_TOKEN);
  }

  /**
   * Store refresh token securely
   */
  async setRefreshToken(token: string): Promise<void> {
    await this.storage.setItem(KEYS.REFRESH_TOKEN, token);
  }

  /**
   * Retrieve refresh token
   */
  async getRefreshToken(): Promise<string | null> {
    return await this.storage.getItem(KEYS.REFRESH_TOKEN);
  }

  /**
   * Store user data (non-sensitive, but keep it secure)
   */
  async setUserData(userData: { id: string; name: string; email: string }): Promise<void> {
    await this.storage.setItem(KEYS.USER_DATA, JSON.stringify(userData));
  }

  /**
   * Retrieve user data
   */
  async getUserData(): Promise<{ id: string; name: string; email: string } | null> {
    const data = await this.storage.getItem(KEYS.USER_DATA);
    if (!data) return null;

    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }

  /**
   * Clear all auth data (logout)
   */
  async clearAuthData(): Promise<void> {
    await Promise.all([
      this.storage.removeItem(KEYS.ACCESS_TOKEN),
      this.storage.removeItem(KEYS.REFRESH_TOKEN),
      this.storage.removeItem(KEYS.USER_DATA),
    ]);
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const token = await this.getAccessToken();
    return token !== null;
  }
}

/** Default instance */
export const secureStorage = new SecureStorageService();

/** Export for dependency injection in tests */
export { SecureStorageService, type SecureStorage };
