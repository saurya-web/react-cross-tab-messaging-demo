import React from 'react';

export const ActionButtons = ({ 
  isLoggedIn, 
  theme,
  onLogout,
  onDataUpdate,
  onCartUpdate,
  onThemeChange,
  onBroadcastNotification,
  onPageFocus
}) => {
  return (
    <div className="actions">
      <button 
        onClick={onLogout} 
        disabled={!isLoggedIn}
        className="logout-btn"
      >
        🚪 Logout (All Tabs)
      </button>
      <button 
        onClick={onDataUpdate}
        disabled={!isLoggedIn}
        className="refresh-btn"
      >
        🔄 Refresh Data
      </button>
      <button 
        onClick={onCartUpdate}
        disabled={!isLoggedIn}
        className="cart-btn"
      >
        🛒 Add to Cart
      </button>
      <button 
        onClick={onThemeChange}
        disabled={!isLoggedIn}
        className="theme-btn"
      >
        {theme === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light'}
      </button>
      <button 
        onClick={onBroadcastNotification}
        disabled={!isLoggedIn}
        className="notify-btn"
      >
        📢 Broadcast Message
      </button>
      <button 
        onClick={onPageFocus}
        disabled={!isLoggedIn}
        className="focus-btn"
      >
        👁️ Simulate Focus
      </button>
    </div>
  );
};
