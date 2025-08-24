import React, { useState, useEffect } from 'react';
import './App.css';
import { useTabTracker } from './hooks/useTabTracker';
import { useTabMessenger } from './utils/tabMessenger';
import { useTabMessaging } from './hooks/useTabMessaging';

// Components
import { UserStatus } from './components/UserStatus';
import { ActionButtons } from './components/ActionButtons';
import { TabInfo, TabList } from './components/TabDisplay';
import { TestInstructions } from './components/TestInstructions';
import { 
  NotificationsContainer, 
  LogoutModal, 
  RefreshNotification 
} from './components/Notifications';

function App() {
  const { tabId, openTabs, tabCount } = useTabTracker();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showRefreshNotification, setShowRefreshNotification] = useState(false);

  // Get messaging state and handlers
  const messaging = useTabMessaging();

  // Handle messages from other tabs with centralized logic
  const handleTabMessage = (message) => {
    const result = messaging.handleIncomingMessage(message);
    
    if (result?.type === 'SHOW_LOGOUT_MODAL') {
      setShowLogoutModal(true);
    } else if (result?.type === 'SHOW_REFRESH_NOTIFICATION') {
      setShowRefreshNotification(true);
    }
  };

  const { sendMessage } = useTabMessenger(handleTabMessage, tabId);
  
  // Initialize messaging with sendMessage function
  useEffect(() => {
    messaging.setSendMessage(sendMessage);
  }, [sendMessage, messaging]);

  // Handle logout confirmation modal
  const handleLogoutConfirm = () => {
    messaging.setIsLoggedIn(false);
    setShowLogoutModal(false);
    setTimeout(() => {
      window.close();
    }, 500);
  };

  const handleLogoutCancel = () => {
    setShowLogoutModal(false);
  };

  // Auto-hide refresh notification
  useEffect(() => {
    if (showRefreshNotification) {
      const timer = setTimeout(() => {
        setShowRefreshNotification(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showRefreshNotification]);

  // Apply theme to document body
  useEffect(() => {
    document.body.className = messaging.theme === 'dark' ? 'dark-theme' : 'light-theme';
  }, [messaging.theme]);

  return (
    <div className={`App ${messaging.theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <h1>React Cross-Tab Messaging Demo</h1>
      
      <UserStatus 
        isLoggedIn={messaging.isLoggedIn}
        lastDataUpdate={messaging.lastDataUpdate}
        cartItems={messaging.cartItems}
        theme={messaging.theme}
      />

      <ActionButtons
        isLoggedIn={messaging.isLoggedIn}
        theme={messaging.theme}
        onLogout={messaging.handleLogout}
        onDataUpdate={messaging.handleDataUpdate}
        onCartUpdate={messaging.handleCartUpdate}
        onThemeChange={messaging.handleThemeChange}
        onBroadcastNotification={messaging.handleBroadcastNotification}
        onPageFocus={() => messaging.handlePageFocus(tabId)}
      />
      
      <TabInfo tabId={tabId} tabCount={tabCount} />
      
      <TabList openTabs={openTabs} currentTabId={tabId} />
      
      <TestInstructions />

      <NotificationsContainer notifications={messaging.notifications} />

      <LogoutModal 
        show={showLogoutModal}
        onConfirm={handleLogoutConfirm}
        onCancel={handleLogoutCancel}
      />

      <RefreshNotification show={showRefreshNotification} />
    </div>
  );
}

export default App;
