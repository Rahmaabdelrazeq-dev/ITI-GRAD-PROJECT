export interface ApiNotification {
  id: string;
  data: {
    title: string;
    message: string;
  };
  read_at: string | null;
  created_at: string;
}

export interface GetNotificationsResponse {
  success: boolean;
  data: ApiNotification[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface AdminNavbarStore {
  showNotifications: boolean;
  notifications: Notification[];

  toggleNotifications: () => void;
  closeAllDropdowns: () => void;

  initializeNotifications: () => Promise<void>;
  markNotificationAsRead: (id: string) => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  clearNotifications: () => Promise<void>;
  markAllNotificationsAsRead: () => Promise<void>;
}
export interface NotificationsListProps {
  notifications: Notification[];
  markNotificationAsRead: (id: string) => void;
  deleteNotification: (id: string) => void;
  clearNotifications: () => void;
  markAllNotificationsAsRead: () => void;
}
