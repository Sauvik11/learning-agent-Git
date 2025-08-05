import storage from '../utils/storage';

const API_BASE_URL = 'http://localhost:5000'; // Change this to your backend URL

class AuthService {
  constructor() {
    this.token = null;
    this.user = null;
    this.isInitialized = false;
  }

  async initialize() {
    if (this.isInitialized) return;
    
    try {
      const token = await storage.getItem('@auth_token');
      const user = await storage.getItem('@user_data');
      
      if (token && user) {
        this.token = token;
        this.user = JSON.parse(user);
      }
      
      this.isInitialized = true;
    } catch (error) {
      console.error('Error initializing auth service:', error);
      this.isInitialized = true;
    }
  }

  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      // Store token and user data
      await this.setAuthData(data.token, data.user);

      return {
        success: true,
        user: data.user,
        token: data.token,
      };
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        error: error.message || 'Registration failed',
      };
    }
  }

  async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      // Store token and user data
      await this.setAuthData(data.token, data.user);

      return {
        success: true,
        user: data.user,
        token: data.token,
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: error.message || 'Login failed',
      };
    }
  }

  async logout() {
    try {
      // Clear stored data
      await storage.removeItem('@auth_token');
      await storage.removeItem('@user_data');
      
      // Clear in-memory data
      this.token = null;
      this.user = null;

      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return {
        success: false,
        error: error.message || 'Logout failed',
      };
    }
  }

  async setAuthData(token, user) {
    try {
      this.token = token;
      this.user = user;
      
      await storage.setItem('@auth_token', token);
      await storage.setItem('@user_data', JSON.stringify(user));
    } catch (error) {
      console.error('Error storing auth data:', error);
      throw error;
    }
  }

  isAuthenticated() {
    return !!this.token && !!this.user;
  }

  getCurrentUser() {
    return this.user;
  }

  getToken() {
    return this.token;
  }

  // Social login methods (placeholder for future implementation)
  async loginWithGoogle() {
    // TODO: Implement Google OAuth
    return {
      success: false,
      error: 'Google login not implemented yet',
    };
  }

  async loginWithFacebook() {
    // TODO: Implement Facebook OAuth
    return {
      success: false,
      error: 'Facebook login not implemented yet',
    };
  }
}

// Create and export a singleton instance
const authService = new AuthService();
export default authService;
