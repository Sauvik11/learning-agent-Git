import storage from '../utils/storage';

const API_BASE_URL = 'http://127.0.0.1:5001'; // Change this to your backend URL

class AuthService {
  constructor() {
    this.user = null;
    this.isInitialized = false;
  }

  async initialize() {
    if (this.isInitialized) return;

    try {
      const user = await storage.getItem('@user_data');

      if (user) {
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
      // Map frontend data to backend expected format
      const backendData = {
        username: userData.email.split('@')[0], // Generate username from email
        email: userData.email,
        password: userData.password,
        first_name: userData.name ? userData.name.split(' ')[0] : '',
        last_name: userData.name ? userData.name.split(' ').slice(1).join(' ') : '',
        interests: userData.interests || '',
        learning_style: userData.learningStyle || ''
      };

      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(backendData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      // Create user object for frontend
      const user = {
        id: Date.now(), // Temporary ID since backend doesn't return user data on registration
        name: userData.name,
        email: userData.email,
        username: backendData.username,
        interests: userData.interests,
        learningStyle: userData.learningStyle
      };

      // Store user data
      await this.setAuthData(user);

      return {
        success: true,
        user: user,
        message: data.message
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

      // Create user object from backend response
      const user = {
        id: data.user.id,
        name: `${data.user.first_name || ''} ${data.user.last_name || ''}`.trim(),
        email: data.user.email,
        username: data.user.username,
        interests: data.user.interests,
        learningStyle: data.user.learning_style,
        progress: data.user.progress,
        responseData: data.user.response_data
      };

      // Store user data
      await this.setAuthData(user);

      return {
        success: true,
        user: user,
        message: data.message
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
      await storage.removeItem('@user_data');

      // Clear in-memory data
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

  async setAuthData(user) {
    try {
      this.user = user;

      await storage.setItem('@user_data', JSON.stringify(user));
    } catch (error) {
      console.error('Error storing auth data:', error);
      throw error;
    }
  }

  isAuthenticated() {
    return !!this.user;
  }

  getCurrentUser() {
    return this.user;
  }

  // Method to update user profile with onboarding data
  async updateUserProfile(onboardingData) {
    if (!this.user) return { success: false, error: 'User not authenticated' };

    try {
      // Map onboarding data to backend format with separate fields
      const updateData = {
        email: onboardingData.email || this.user.email, // Include email for backend identification
        first_name: onboardingData.name ? onboardingData.name.split(' ')[0] : this.user.name?.split(' ')[0] || '',
        last_name: onboardingData.name ? onboardingData.name.split(' ').slice(1).join(' ') : this.user.name?.split(' ').slice(1).join(' ') || '',
        interests: onboardingData.interests || '',
        learning_style: onboardingData.learningStyle?.id || onboardingData.learningStyle || '',
        language: onboardingData.language || null, // Send as object with code, name
        tutor: onboardingData.avatar || null // Send as object with id, title, image
      };

      const response = await fetch(`${API_BASE_URL}/auth/update-profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Profile update failed');
      }

      // Update local user data
      const updatedUser = {
        ...this.user,
        name: onboardingData.name || this.user.name,
        interests: onboardingData.interests || this.user.interests,
        learningStyle: onboardingData.learningStyle || this.user.learningStyle,
        language: onboardingData.language || this.user.language,
        tutor: onboardingData.avatar || this.user.tutor
      };

      await this.setAuthData(updatedUser);

      return {
        success: true,
        user: updatedUser,
        message: data.message
      };
    } catch (error) {
      console.error('Profile update error:', error);
      return {
        success: false,
        error: error.message || 'Profile update failed',
      };
    }
  }

  // Method to get user profile with additional data from database
  async getUserProfile() {
    if (!this.user) return null;

    try {
      const response = await fetch(`${API_BASE_URL}/auth/profile?email=${encodeURIComponent(this.user.email)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        // Update user data with latest from backend
        console.log('User profile data:', data);

        const updatedUser = {
          id: data.user.id,
          name: `${data.user.first_name || ''} ${data.user.last_name || ''}`.trim(),
          email: data.user.email,
          username: data.user.username,
          interests: data.user.interests,
          learningStyle: data.user.learning_style,
          language: data.user.language,
          tutor: data.user.tutor,
          onboardingCompleted: data.user.onboarding_completed,
          createdAt: data.user.created_at,
          lastLogin: data.user.last_login
        };

        await this.setAuthData(updatedUser);
        return updatedUser;
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }

    return this.user;
  }

  // Method to check if user has completed onboarding
  async hasCompletedOnboarding() {
    const profile = await this.getUserProfile();
    return profile?.onboardingCompleted || false;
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
