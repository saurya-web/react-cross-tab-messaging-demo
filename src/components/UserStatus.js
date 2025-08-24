import React from 'react';

export const UserStatus = ({ isLoggedIn, lastDataUpdate, cartItems, theme }) => {
  return (
    <div className="user-status">
      <p><strong>Status:</strong> {isLoggedIn ? '🟢 Logged In' : '🔴 Logged Out'}</p>
      <p><strong>Last Data Update:</strong> {new Date(lastDataUpdate).toLocaleTimeString()}</p>
      <p><strong>Cart Items:</strong> {cartItems} 🛒</p>
      <p><strong>Theme:</strong> {theme === 'light' ? '☀️ Light' : '🌙 Dark'}</p>
    </div>
  );
};
