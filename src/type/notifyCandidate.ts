export interface ApiNotification {
  id: string;
  user_id: string | null;
  notifiable_type: string;
  notifiable_id: number;
  type: string;
  data: {
    title: string;
    message: string;
  };
  read_at: string | null;
  created_at: string;
  updated_at: string;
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

export interface CandidateNavbarStore {
  notifications: Notification[];
  showNotifications: boolean;

  toggleNotifications: () => void;
  closeNotifications: () => void;

  initializeNotifications: () => Promise<void>;
  markNotificationAsRead: (id: string) => Promise<void>;
  markAllNotificationsAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  clearNotifications: () => Promise<void>;
}