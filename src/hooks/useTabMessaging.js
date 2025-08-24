import { useState, useRef } from 'react';

export const useTabMessaging = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [lastDataUpdate, setLastDataUpdate] = useState(Date.now());
  const [cartItems, setCartItems] = useState(3);
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState([]);
  const sendMessageRef = useRef(null);

  // Store the sendMessage function reference
  const setSendMessage = (sendMessageFunc) => {
    sendMessageRef.current = sendMessageFunc;
  };

  const addNotification = (message) => {
    const id = crypto.randomUUID();
    setNotifications(prev => [...prev, { id, message, timestamp: Date.now() }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  // Handle incoming messages from other tabs
  const handleIncomingMessage = (message) => {
    switch (message.type) {
      case 'logout':
        return { type: 'SHOW_LOGOUT_MODAL' };
      case 'data_refresh':
        setLastDataUpdate(Date.now());
        return { type: 'SHOW_REFRESH_NOTIFICATION' };
      case 'cart_updated':
        setCartItems(message.payload.items);
        addNotification(`🛒 Cart updated: ${message.payload.items} items`);
        break;
      case 'theme_changed':
        setTheme(message.payload.theme);
        addNotification(`🎨 Theme changed to ${message.payload.theme}`);
        break;
      case 'user_notification':
        addNotification(`📢 ${message.payload.message}`);
        break;
      case 'page_focus':
        addNotification(`👁️ Tab ${message.payload.tabId.slice(0, 8)} gained focus`);
        break;
      default:
        console.log('Unknown message type:', message.type);
    }
    return null;
  };

  // Action handlers
  const handleLogout = () => {
    if (sendMessageRef.current) {
      sendMessageRef.current('logout', { reason: 'User logged out' });
    }
    setIsLoggedIn(false);
  };

  const handleDataUpdate = () => {
    setLastDataUpdate(Date.now());
    if (sendMessageRef.current) {
      sendMessageRef.current('data_refresh', { updatedAt: Date.now() });
    }
  };

  const handleCartUpdate = () => {
    const newCount = cartItems + 1;
    setCartItems(newCount);
    if (sendMessageRef.current) {
      sendMessageRef.current('cart_updated', { items: newCount });
    }
  };

  const handleThemeChange = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (sendMessageRef.current) {
      sendMessageRef.current('theme_changed', { theme: newTheme });
    }
  };

  const handleBroadcastNotification = () => {
    const messages = [
      'System maintenance in 5 minutes',
      'New feature available!',
      'Your session will expire soon',
      'Important update available'
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    if (sendMessageRef.current) {
      sendMessageRef.current('user_notification', { message: randomMessage });
    }
  };

  const handlePageFocus = (tabId) => {
    if (sendMessageRef.current) {
      sendMessageRef.current('page_focus', { tabId, timestamp: Date.now() });
    }
  };

  return {
    // State
    isLoggedIn,
    lastDataUpdate,
    cartItems,
    theme,
    notifications,
    
    // State setters
    setIsLoggedIn,
    
    // Function to inject sendMessage
    setSendMessage,
    
    // Action handlers
    handleLogout,
    handleDataUpdate,
    handleCartUpdate,
    handleThemeChange,
    handleBroadcastNotification,
    handlePageFocus,
    
    // Message handler
    handleIncomingMessage
  };
};
