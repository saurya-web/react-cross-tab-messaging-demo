import React from 'react';

export const TestInstructions = () => {
  return (
    <div className="instructions">
      <h4>Test Cross-Tab Messaging:</h4>
      <ul>
        <li>✅ Open multiple tabs</li>
        <li>🚪 <strong>Logout:</strong> Signals all tabs to show logout modal</li>
        <li>🔄 <strong>Refresh Data:</strong> Notifies other tabs of data updates</li>
        <li>🛒 <strong>Cart Update:</strong> Syncs shopping cart across tabs</li>
        <li>🎨 <strong>Theme Change:</strong> Updates theme in all tabs</li>
        <li>📢 <strong>Broadcast:</strong> Sends notifications to all tabs</li>
        <li>👁️ <strong>Focus:</strong> Notifies when tab gains focus</li>
      </ul>
    </div>
  );
};
