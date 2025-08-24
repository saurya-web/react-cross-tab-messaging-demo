/**
 * Simple cross-tab messaging system
 * Allows sending messages between tabs using localStorage events
 */

export class TabMessenger {
  static STORAGE_KEY = 'tab_messages';
  
  /**
   * Send a message to all other tabs
   * @param {string} type - Message type (e.g., 'logout', 'refresh', 'data_update')
   * @param {object} payload - Message data
   * @param {string} fromTabId - ID of the sending tab
   */
  static sendMessage(type, payload = {}, fromTabId = '') {
    const message = {
      id: crypto.randomUUID(),
      type,
      payload,
      fromTabId,
      timestamp: Date.now()
    };

    // Store message temporarily to trigger storage event
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(message));
    
    // Clean up immediately (other tabs will receive the storage event)
    setTimeout(() => {
      localStorage.removeItem(this.STORAGE_KEY);
    }, 100);
  }

  /**
   * Listen for messages from other tabs
   * @param {function} callback - Function to call when message received
   * @returns {function} Cleanup function to remove listener
   */
  static listen(callback) {
    const handleStorageChange = (event) => {
      if (event.key === this.STORAGE_KEY && event.newValue) {
        try {
          const message = JSON.parse(event.newValue);
          callback(message);
        } catch (error) {
          console.error('Error parsing tab message:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }
}

/**
 * Hook for cross-tab messaging
 */
import { useEffect, useRef } from 'react';

export const useTabMessenger = (onMessage, tabId = '') => {
  const onMessageRef = useRef(onMessage);
  onMessageRef.current = onMessage;

  useEffect(() => {
    const cleanup = TabMessenger.listen((message) => {
      // Don't process messages from the same tab
      if (message.fromTabId !== tabId) {
        onMessageRef.current(message);
      }
    });

    return cleanup;
  }, [tabId]);

  const sendMessage = (type, payload = {}) => {
    TabMessenger.sendMessage(type, payload, tabId);
  };

  return { sendMessage };
};
