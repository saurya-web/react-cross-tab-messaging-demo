import React from 'react';

export const NotificationsContainer = ({ notifications }) => {
  return (
    <div className="notifications-container">
      {notifications.map(notification => (
        <div key={notification.id} className="live-notification">
          {notification.message}
        </div>
      ))}
    </div>
  );
};

export const LogoutModal = ({ show, onConfirm, onCancel }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>⚠️ Logout Detected</h3>
        <p>Another tab has logged out. This tab will be closed.</p>
        <div className="modal-actions">
          <button onClick={onConfirm} className="confirm-btn">
            OK, Close Tab
          </button>
          <button onClick={onCancel} className="cancel-btn">
            Stay Open
          </button>
        </div>
      </div>
    </div>
  );
};

export const RefreshNotification = ({ show }) => {
  if (!show) return null;

  return (
    <div className="notification">
      🔄 Data updated from another tab!
    </div>
  );
};
