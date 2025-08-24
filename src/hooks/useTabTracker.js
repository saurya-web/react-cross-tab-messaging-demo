import { useEffect, useState, useRef } from 'react';

/**
 * Custom hook for tracking browser tabs
 * Handles unique tab IDs, heartbeat mechanism, and cross-tab communication
 */
export const useTabTracker = () => {
  const [tabId, setTabId] = useState('');
  const [openTabs, setOpenTabs] = useState([]);
  const heartbeatInterval = useRef(null);
  const tabIdRef = useRef('');

  useEffect(() => {
    // Generate unique tab ID or detect duplicates
    let id = sessionStorage.getItem('tabId');
    
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem('tabId', id);
    } else {
      // Check for tab duplication
      const existingTabs = JSON.parse(localStorage.getItem('openTabs') || '[]');
      const duplicateTab = existingTabs.find(tab => 
        tab.id === id && Date.now() - tab.lastHeartbeat < 5000
      );
      
      if (duplicateTab) {
        id = crypto.randomUUID();
        sessionStorage.setItem('tabId', id);
      }
    }
    
    setTabId(id);
    tabIdRef.current = id;

    // Helper functions
    const updateTabsList = () => {
      const tabs = JSON.parse(localStorage.getItem('openTabs') || '[]');
      const now = Date.now();
      
      // Clean up stale tabs (older than 10 seconds)
      const activeTabs = tabs.filter(tab => now - tab.lastHeartbeat < 10000);
      
      // Add or update current tab
      const currentTabIndex = activeTabs.findIndex(tab => tab.id === id);
      const tabData = {
        id,
        lastHeartbeat: now,
        created: currentTabIndex >= 0 ? activeTabs[currentTabIndex].created : now
      };

      if (currentTabIndex >= 0) {
        activeTabs[currentTabIndex] = tabData;
      } else {
        activeTabs.push(tabData);
      }

      localStorage.setItem('openTabs', JSON.stringify(activeTabs));
      setOpenTabs(activeTabs);
      return activeTabs;
    };

    // Initialize
    updateTabsList();

    // Start heartbeat
    heartbeatInterval.current = setInterval(updateTabsList, 2000);

    // Listen for changes from other tabs
    const handleStorageChange = (e) => {
      if (e.key === 'openTabs') {
        setOpenTabs(JSON.parse(e.newValue || '[]'));
      }
    };
    window.addEventListener('storage', handleStorageChange);

    // Cleanup on tab close
    const handleUnload = () => {
      const tabs = JSON.parse(localStorage.getItem('openTabs') || '[]');
      const updatedTabs = tabs.filter(tab => tab.id !== id);
      localStorage.setItem('openTabs', JSON.stringify(updatedTabs));
    };
    
    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('unload', handleUnload);

    // Cleanup function
    return () => {
      if (heartbeatInterval.current) {
        clearInterval(heartbeatInterval.current);
      }
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('unload', handleUnload);
      handleUnload();
    };
  }, []);

  return {
    tabId,
    openTabs,
    tabCount: openTabs.length
  };
};
