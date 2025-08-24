# React Cross-Tab Messaging Demo

A comprehensive React application demonstrating cross-tab communication, tab tracking, and real-time messaging patterns for modern web applications.

## 🚀 Features

✅ **Unique tab tracking** - Each tab gets a unique identifier using `crypto.randomUUID()`  
✅ **No duplicate count on refresh** - Page refreshes don't create duplicate counts  
✅ **Correct behavior when duplicating tabs** - Cmd+D/Ctrl+D creates new unique tabs  
✅ **Adjust count when a tab is closed** - Real-time count updates via heartbeat mechanism  
✅ **Cross-tab messaging** - Comprehensive messaging system for tab communication  
✅ **Auto-close tabs on logout** - Logout from one tab signals all others  
✅ **Theme synchronization** - Theme changes propagate across all tabs instantly  
✅ **Real-time notifications** - Live notifications with auto-cleanup  
✅ **Modular component architecture** - Clean, reusable components  
✅ **Dark/Light theme support** - Complete CSS theming with smooth transitions  

## 🏗️ Architecture

### Component-Based Structure
```
src/
├── components/              # Reusable UI components
│   ├── UserStatus.js       # User status display
│   ├── ActionButtons.js    # Action button controls
│   ├── TabDisplay.js       # Tab information components
│   ├── TestInstructions.js # Testing instructions
│   └── Notifications.js    # Notification system components
├── hooks/                   # Custom React hooks
│   ├── useTabTracker.js    # Core tab tracking logic
│   └── useTabMessaging.js  # Business logic for messaging
├── utils/                   # Utility modules
│   ├── tabMessenger.js     # Cross-tab communication system
│   └── tabUtils.js         # Formatting utilities
├── App.js                  # Main application component
├── App.css                 # Complete styling with theme support
└── index.js               # Application entry point
```

### Key Components

#### **Core Components**
- **`UserStatus`** - Displays login status, data update time, cart items, and current theme
- **`ActionButtons`** - Six action buttons for logout, data refresh, cart updates, theme switching, broadcasting, and focus simulation
- **`TabInfo` & `TabList`** - Display current tab information and list of all active tabs
- **`TestInstructions`** - Interactive instructions for testing features
- **`NotificationsContainer`** - Live notification system with auto-cleanup
- **`LogoutModal`** - Confirmation modal for logout actions
- **`RefreshNotification`** - Data refresh notification overlay

#### **Custom Hooks**
- **`useTabTracker`** - Manages tab lifecycle, heartbeat, and cleanup
- **`useTabMessaging`** - Handles business logic for cross-tab messaging and state management

#### **Utilities**
- **`TabMessenger`** - Core messaging class with event handling
- **`useTabMessenger`** - React hook wrapper for TabMessenger
- **`tabUtils`** - Formatting functions for tab IDs, age, and timestamps

## 🔧 How it Works

### Tab Tracking System
The `useTabTracker` hook provides comprehensive tab management:

1. **Unique ID Generation** - Uses `crypto.randomUUID()` for guaranteed uniqueness
2. **Duplicate Detection** - Checks existing active tabs to handle Cmd+D/Ctrl+D duplication
3. **Heartbeat Mechanism** - 2-second intervals to maintain active tab registry
4. **Cleanup Process** - Removes stale tabs after 10 seconds of inactivity
5. **Cross-Tab Sync** - Uses localStorage events for real-time synchronization

### Cross-Tab Messaging Architecture
The messaging system consists of multiple layers:

#### **TabMessenger Class** - Core Communication
```javascript
// Send message to all other tabs
TabMessenger.sendMessage('logout', { reason: 'User logged out' }, tabId);

// Listen for messages from other tabs
TabMessenger.listen((message) => {
  console.log('Received:', message.type, message.payload);
});
```

#### **useTabMessenger Hook** - React Integration
```javascript
const { sendMessage } = useTabMessenger(handleMessage, tabId);

// Send messages with automatic tab ID injection
sendMessage('logout', { reason: 'User clicked logout' });
sendMessage('data_refresh', { updatedAt: Date.now() });
```

#### **useTabMessaging Hook** - Business Logic
Centralizes all messaging state and handlers:
- User login status
- Data update timestamps  
- Shopping cart state
- Theme preferences
- Live notifications
- Message routing and handling

### Theme System
Complete theming support with:
- **CSS Custom Properties** - Dynamic color schemes
- **Body Class Toggle** - Document-level theme application
- **Component Theme Awareness** - All components respond to theme changes
- **Cross-Tab Synchronization** - Theme changes propagate instantly
- **Smooth Transitions** - Animated theme switching

## 🚀 Usage

### Installation & Setup
```bash
# Clone or download the project
npm install
npm start
```

The application will open at `http://localhost:3000`

> **Note:** The project name reflects its evolution from a simple tab tracker to a comprehensive cross-tab messaging demonstration platform.

### Testing Features

#### **Basic Tab Tracking**
1. Open multiple tabs → Each gets unique ID
2. Refresh page → No duplicate count  
3. Duplicate tab (Cmd+D) → Creates new unique tab
4. Close tabs → Count adjusts automatically
5. Wait 10+ seconds → Inactive tabs removed from list

#### **Cross-Tab Messaging**
1. **🚪 Logout** → All other tabs show logout modal and auto-close
2. **🔄 Refresh Data** → Other tabs get refresh notification with timestamp
3. **🛒 Add to Cart** → Cart count syncs across all tabs instantly
4. **🎨 Toggle Theme** → Theme changes in all tabs with smooth animation
5. **📢 Broadcast Message** → Random notifications appear in all tabs
6. **👁️ Simulate Focus** → Shows which tab gained focus with tab ID

#### **Visual Theme Testing**
- Switch between light and dark themes
- Notice immediate changes in all tabs
- Observe smooth color transitions
- Test all UI components in both themes
## � Message Types & Examples

The messaging system supports various message types for different use cases:

### **Authentication & Security**
```javascript
// User logout - closes all tabs
sendMessage('logout', { reason: 'User logged out', timestamp: Date.now() });

// Session timeout warning  
sendMessage('session_warning', { expiresIn: 300 }); // 5 minutes

// Force re-authentication
sendMessage('auth_required', { redirectTo: '/login' });
```

### **Data Synchronization**
```javascript
// Data refresh - reload content in other tabs
sendMessage('data_refresh', { updatedAt: Date.now(), table: 'users' });

// Real-time updates
sendMessage('record_updated', { id: 123, type: 'user', changes: {...} });
sendMessage('record_deleted', { id: 456, type: 'product' });
```

### **E-commerce & Shopping**
```javascript
// Shopping cart updates
sendMessage('cart_updated', { items: 5, total: 299.99 });
sendMessage('item_added', { productId: 'ABC123', name: 'Cool Product' });
sendMessage('checkout_started', { cartId: 'cart_789' });
```

### **UI/UX Synchronization**
```javascript
// Theme changes
sendMessage('theme_changed', { theme: 'dark', primaryColor: '#333' });

// Language/locale changes
sendMessage('locale_changed', { locale: 'es-ES', currency: 'EUR' });

// Layout preferences
sendMessage('layout_updated', { sidebar: 'collapsed', view: 'grid' });
```

### **Notifications & Alerts**
```javascript
// System notifications
sendMessage('user_notification', { 
  message: 'System maintenance in 5 minutes',
  type: 'warning',
  priority: 'high'
});

// Real-time alerts
sendMessage('new_message', { from: 'John Doe', preview: 'Hey there!' });
sendMessage('task_assigned', { taskId: 'T-456', assignee: 'current_user' });
```

### **Page State & Navigation**
```javascript
// Page focus tracking
sendMessage('page_focus', { tabId, url: window.location.href });

// Navigation events
sendMessage('route_changed', { from: '/dashboard', to: '/profile' });

// Form state synchronization
sendMessage('form_saved', { formId: 'user-profile', isDirty: false });
```

## 🛠️ Technical Implementation

### Component Architecture
- **Functional Components** - Modern React patterns with hooks
- **Props-Based Communication** - Clean component interfaces
- **Separation of Concerns** - UI components separate from business logic
- **Reusable Components** - Modular design for maintainability

### State Management
- **useState Hook** - Local component state
- **useEffect Hook** - Side effects and lifecycle management  
- **useRef Hook** - Persistent references and DOM access
- **Custom Hooks** - Encapsulated business logic

### Performance Optimizations
- **Heartbeat Mechanism** - Efficient tab tracking with minimal overhead
- **Auto-cleanup** - Prevents memory leaks with notification timeouts
- **Event-driven Communication** - Efficient cross-tab messaging
- **CSS Transitions** - Smooth UI animations

### Browser APIs Used
- **`crypto.randomUUID()`** - Secure unique ID generation
- **`localStorage`** - Cross-tab communication medium
- **`storage` events** - Real-time localStorage change detection
- **`setTimeout/clearTimeout`** - Cleanup and notification management
- **`window.close()`** - Programmatic tab closing

## 🎯 Real-World Applications

### **E-commerce Store**
```javascript
// User adds item to cart in Tab A
sendMessage('cart_updated', { items: 3, total: 89.97 });

// Tab B receives message and updates cart icon
const handleMessage = (message) => {
  if (message.type === 'cart_updated') {
    updateCartDisplay(message.payload.items);
    showNotification('🛒 Cart updated');
  }
};
```

### **Admin Dashboard**
```javascript
// Admin updates user settings in Tab A
sendMessage('user_settings_changed', { userId: 123, settings: {...} });

// All other admin tabs refresh user data
const handleMessage = (message) => {
  if (message.type === 'user_settings_changed') {
    refreshUserData(message.payload.userId);
    showAlert('User settings updated by another admin');
  }
};
```

### **Collaborative Editing**
```javascript
// Document edited in Tab A
sendMessage('document_updated', { 
  docId: 'doc123', 
  changes: [...], 
  author: 'user456' 
});

// Other tabs show "Document updated by [author]" notification
const handleMessage = (message) => {
  if (message.type === 'document_updated') {
    refreshDocument(message.payload.docId);
    showCollaborationNotice(message.payload.author);
  }
};
```

## 📦 Dependencies

- **React 18.2.0** - Core framework
- **React DOM 18.2.0** - DOM rendering
- **React Scripts 5.0.1** - Build tooling
- **PropTypes 15.8.1** - Type checking (if needed)

## 🔮 Future Enhancements

- **WebSocket Integration** - Real-time server communication
- **Service Worker Support** - Background sync capabilities
- **IndexedDB Storage** - Persistent data storage
- **TypeScript Migration** - Type safety and better DX
- **Unit Testing** - Jest and React Testing Library
- **Storybook Integration** - Component documentation
- **PWA Features** - Offline support and installation

---

**Simple, effective, and extensible! 🎯**

Built with modern React patterns and designed as a comprehensive demo for real-world cross-tab communication scenarios.
