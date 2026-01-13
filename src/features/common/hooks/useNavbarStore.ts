import { create } from "zustand";
import { devtools } from "zustand/middleware";
import Pusher from "pusher-js";
import type {
  AdminNavbarStore,
  Notification,
  ApiNotification,
} from "../../../type/admin/Notification";
import {
  clearNotificationsService,
  deleteNotificationService,
  getNotificationsService,
  markAllNotificationsAsReadService,
  markNotificationAsReadService,
} from "../../../lib/admin/notificationsService";

interface PusherNotificationPayload {
  id: string;
  data: {
    title: string;
    message: string;
  };
}

export const useNavbarStore = create<AdminNavbarStore>()(
  devtools(
    (set) => ({
      showNotifications: false,
      notifications: [],

      toggleNotifications: () =>
        set((state) => ({ showNotifications: !state.showNotifications })),

      closeAllDropdowns: () => set({ showNotifications: false }),

      initializeNotifications: async () => {
        try {
          const res = await getNotificationsService();

          const mapped: Notification[] = res.data.map((n: ApiNotification) => ({
            id: n.id,
            title: n.data.title,
            message: n.data.message,
            time: new Date(n.created_at).toLocaleString(),
            read: Boolean(n.read_at),
          }));

          set({ notifications: mapped });

          /* ====== PUSHER (public channel) ====== */
          const win = window as typeof window & {
            __adminPusherInitialized?: boolean;
          };

          if (!win.__adminPusherInitialized) {
            const pusher = new Pusher(import.meta.env.VITE_PUSHER_APP_KEY, {
              cluster: import.meta.env.VITE_PUSHER_CLUSTER,
            });

            const channel = pusher.subscribe("admin-public");

            channel.bind(
              "notification.created",
              (data: PusherNotificationPayload) => {
                set((state) => ({
                  notifications: [
                    {
                      id: data.id,
                      title: data.data.title,
                      message: data.data.message,
                      time: "Just now",
                      read: false,
                    },
                    ...state.notifications,
                  ],
                }));
              }
            );

            win.__adminPusherInitialized = true;
          }
        } catch (error) {
          console.error("Failed to initialize notifications", error);
        }
      },

      markNotificationAsRead: async (id: string) => {
        try {
          await markNotificationAsReadService(id);
          set((state) => ({
            notifications: state.notifications.map((n) =>
              n.id === id ? { ...n, read: true } : n
            ),
          }));
        } catch (error) {
          console.error("Failed to mark notification as read", error);
        }
      },

      deleteNotification: async (id: string) => {
        try {
          await deleteNotificationService(id);
          set((state) => ({
            notifications: state.notifications.filter((n) => n.id !== id),
          }));
        } catch (error) {
          console.error("Failed to delete notification", error);
        }
      },

      markAllNotificationsAsRead: async () => {
        try {
          await markAllNotificationsAsReadService();
          set((state) => ({
            notifications: state.notifications.map((n) => ({
              ...n,
              read: true,
            })),
          }));
        } catch (error) {
          console.error("Failed to mark all notifications as read", error);
        }
      },

      clearNotifications: async () => {
        try {
          await clearNotificationsService();
          set({ notifications: [] });
        } catch (error) {
          console.error("Failed to clear notifications", error);
        }
      },
    }),
    { name: "AdminNavbarStore" }
  )
);
