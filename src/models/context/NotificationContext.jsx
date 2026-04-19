import { createContext, useReducer, useEffect } from 'react';
import notificationService from '../services/notificationService';

export const NotificationContext = createContext();

// Action Types
const SET_NOTIFICATIONS = 'SET_NOTIFICATIONS';
const ADD_NOTIFICATION = 'ADD_NOTIFICATION';
const MARK_READ = 'MARK_READ';
const MARK_ALL_READ = 'MARK_ALL_READ';
const DELETE_NOTIFICATION = 'DELETE_NOTIFICATION';
const SET_UNREAD_COUNT = 'SET_UNREAD_COUNT';
const SET_LOADING = 'SET_LOADING';

// Initial State
const initialState = {
  notifications: [],
  unreadCount: 0,
  isLoading: false,
};

// Reducer Function
function notificationReducer(state, action) {
  switch (action.type) {
    case SET_NOTIFICATIONS:
      return {
        ...state,
        notifications: action.payload,
      };

    case ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      };

    case MARK_READ:
      return {
        ...state,
        notifications: state.notifications.map((notif) =>
          notif.id === action.payload
            ? { ...notif, read: true }
            : notif
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      };

    case MARK_ALL_READ:
      return {
        ...state,
        notifications: state.notifications.map((notif) => ({
          ...notif,
          read: true,
        })),
        unreadCount: 0,
      };

    case DELETE_NOTIFICATION: {
      const notif = state.notifications.find((n) => n.id === action.payload);
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
        unreadCount: notif && !notif.read ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
      };
    }

    case SET_UNREAD_COUNT:
      return {
        ...state,
        unreadCount: action.payload,
      };

    case SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    default:
      return state;
  }
}

// Notification Provider Component
export function NotificationProvider({ children }) {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  // Fetch notifications on mount and poll every 30 seconds
  // Note: API calls are disabled until backend is connected
  useEffect(() => {
    // Set mock notifications for development
    const mockNotifications = [
      { id: 1, title: 'طلب جديد', message: 'لديك طلب جديد من صيدلية النور', read: false, type: 'order', createdAt: new Date().toISOString() },
      { id: 2, title: 'تم قبول الطلب', message: 'تم قبول طلبك رقم #1024', read: false, type: 'order', createdAt: new Date().toISOString() },
      { id: 3, title: 'تنبيه مخزون', message: 'المنتج باراسيتامول قارب على النفاد', read: true, type: 'stock', createdAt: new Date().toISOString() },
    ];
    dispatch({ type: SET_NOTIFICATIONS, payload: mockNotifications });
    dispatch({ type: SET_UNREAD_COUNT, payload: mockNotifications.filter(n => !n.read).length });
    dispatch({ type: SET_LOADING, payload: false });
  }, []);

  // Until the backend is wired up we optimistically update local state first,
  // then try to sync to the server. If the call fails (e.g. mock mode, no API),
  // the UI still reflects the user's action instead of erroring out.
  const markAsRead = async (id) => {
    dispatch({ type: MARK_READ, payload: id });
    try {
      await notificationService.markAsRead(id);
    } catch (error) {
      console.warn('تعذّر مزامنة حالة الإشعار مع الخادم:', error?.message || error);
    }
  };

  const markAllAsRead = async () => {
    dispatch({ type: MARK_ALL_READ });
    try {
      await notificationService.markAllAsRead();
    } catch (error) {
      console.warn('تعذّر مزامنة حالة الإشعارات مع الخادم:', error?.message || error);
    }
  };

  const deleteNotification = async (id) => {
    dispatch({ type: DELETE_NOTIFICATION, payload: id });
    try {
      await notificationService.deleteNotification(id);
    } catch (error) {
      console.warn('تعذّر حذف الإشعار من الخادم:', error?.message || error);
    }
  };

  const value = {
    notifications: state.notifications,
    unreadCount: state.unreadCount,
    isLoading: state.isLoading,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}
