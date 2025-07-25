// Simple storage utility for web and mobile compatibility
import { Platform } from 'react-native';

class SimpleStorage {
  constructor() {
    this.storage = {};
    
    // For web, use localStorage if available
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      this.useLocalStorage = true;
    } else {
      this.useLocalStorage = false;
    }
  }

  async getItem(key) {
    try {
      if (this.useLocalStorage) {
        return window.localStorage.getItem(key);
      } else {
        return this.storage[key] || null;
      }
    } catch (error) {
      console.error('Storage getItem error:', error);
      return null;
    }
  }

  async setItem(key, value) {
    try {
      if (this.useLocalStorage) {
        window.localStorage.setItem(key, value);
      } else {
        this.storage[key] = value;
      }
      return true;
    } catch (error) {
      console.error('Storage setItem error:', error);
      return false;
    }
  }

  async removeItem(key) {
    try {
      if (this.useLocalStorage) {
        window.localStorage.removeItem(key);
      } else {
        delete this.storage[key];
      }
      return true;
    } catch (error) {
      console.error('Storage removeItem error:', error);
      return false;
    }
  }

  async clear() {
    try {
      if (this.useLocalStorage) {
        window.localStorage.clear();
      } else {
        this.storage = {};
      }
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  }
}

// Create and export a singleton instance
const storage = new SimpleStorage();
export default storage;
