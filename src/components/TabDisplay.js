import React from 'react';
import { formatTabId, formatTabAge, formatLastSeen } from '../utils/tabUtils';

export const TabInfo = ({ tabId, tabCount }) => {
  return (
    <div className="tab-info">
      <p><strong>Current Tab ID:</strong> <code>{formatTabId(tabId)}</code></p>
      <p><strong>Total Open Tabs:</strong> <span className="tab-count">{tabCount}</span></p>
    </div>
  );
};

export const TabList = ({ openTabs, currentTabId }) => {
  return (
    <div className="tabs-list">
      <h3>Active Tabs:</h3>
      {openTabs.length === 0 ? (
        <p className="no-tabs">No active tabs detected</p>
      ) : (
        <ul>
          {openTabs.map(tab => (
            <li key={tab.id} className={tab.id === currentTabId ? 'current-tab' : ''}>
              {formatTabId(tab.id)} (age: {formatTabAge(tab.created)}, last seen: {formatLastSeen(tab.lastHeartbeat)})
              {tab.id === currentTabId && <span className="current-indicator"> (current)</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
