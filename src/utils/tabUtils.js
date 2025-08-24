/**
 * Simple utility functions for tab display
 */

export const formatTabId = (tabId) => {
  return tabId ? `${tabId.slice(0, 8)}...` : 'Unknown';
};

export const formatTabAge = (created) => {
  if (!created) return 'Unknown';
  const ageInSeconds = Math.floor((Date.now() - created) / 1000);
  return ageInSeconds < 60 ? `${ageInSeconds}s` : `${Math.floor(ageInSeconds / 60)}m`;
};

export const formatLastSeen = (lastHeartbeat) => {
  if (!lastHeartbeat) return 'Unknown';
  const secondsAgo = Math.floor((Date.now() - lastHeartbeat) / 1000);
  return secondsAgo < 5 ? 'Just now' : `${secondsAgo}s ago`;
};
