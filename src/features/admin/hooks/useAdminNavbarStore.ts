import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface Message {
  id: number;
  sender: string;
  message: string;
  time: string;
  read: boolean;
}

interface AdminNavbarStore {
  showNotifications: boolean;
  showMessages: boolean;
  notifications: Notification[];
  messages: Message[];
  
  toggleNotifications: () => void;
  toggleMessages: () => void;
  closeAllDropdowns: () => void;
  markNotificationAsRead: (id: number) => void;
  markMessageAsRead: (id: number) => void;
  setNotifications: (notifications: Notification[]) => void;
  setMessages: (messages: Message[]) => void;
}

export const useAdminNavbarStore = create<AdminNavbarStore>()(
  devtools(
    (set) => ({
      showNotifications: false,
      showMessages: false,
      notifications: [
        {
          id: 1,
          title: "New User Registration",
          message: "John Doe has registered as a new user",
          time: "5 min ago",
          read: false,
        },
        {
          id: 2,
          title: "Job Application",
          message: "New application received for Senior Developer position",
          time: "1 hour ago",
          read: false,
        },
        {
          id: 3,
          title: "System Update",
          message: "System maintenance scheduled for tonight",
          time: "3 hours ago",
          read: true,
        },
      ],
      messages: [
        {
          id: 1,
          sender: "Sarah Johnson",
          message: "Can you review the latest job posting?",
          time: "10 min ago",
          read: false,
        },
        {
          id: 2,
          sender: "Mike Williams",
          message: "The user permissions have been updated",
          time: "2 hours ago",
          read: false,
        },
        {
          id: 3,
          sender: "Emily Davis",
          message: "Meeting scheduled for tomorrow at 10 AM",
          time: "5 hours ago",
          read: true,
        },
      ],

      toggleNotifications: () =>
        set((state) => ({
          showNotifications: !state.showNotifications,
          showMessages: false,
        })),

      toggleMessages: () =>
        set((state) => ({
          showMessages: !state.showMessages,
          showNotifications: false,
        })),

      closeAllDropdowns: () =>
        set({
          showNotifications: false,
          showMessages: false,
        }),

      markNotificationAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markMessageAsRead: (id) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, read: true } : m
          ),
        })),

      setNotifications: (notifications) => set({ notifications }),
      setMessages: (messages) => set({ messages }),
    }),
    { name: "AdminNavbarStore" }
  )
);
