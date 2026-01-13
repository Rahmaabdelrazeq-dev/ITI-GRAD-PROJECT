import { create } from "zustand";
import { devtools } from "zustand/middleware";
import Pusher from "pusher-js";
import type { CandidateNavbarStore, ApiNotification, Notification } from "../../../type/notifyCandidate";

import {
  getCandidateNotificationsService,
  markCandidateNotificationAsReadService,
  markCandidateAllNotificationsAsReadService,
  deleteCandidateNotificationService,
  clearCandidateNotificationsService,
} from "../../../lib/notificationsCandidate";

export const useCandidateNavbarStore = create<CandidateNavbarStore>()(
  devtools((set) => ({
    notifications: [],
    showNotifications: false,

    toggleNotifications: () =>
      set((s) => ({ showNotifications: !s.showNotifications })),

    closeNotifications: () => set({ showNotifications: false }),

    initializeNotifications: async () => {
      const res = await getCandidateNotificationsService();
      const mapped: Notification[] = res.data.map((n: ApiNotification) => ({
        id: n.id,
        title: n.data.title,
        message: n.data.message,
        time: new Date(n.created_at).toLocaleString(),
        read: !!n.read_at,
      }));
      set({ notifications: mapped });

      // Pusher - public channel
      if (!(window as { _candidatePusher?: boolean })._candidatePusher) {
        const pusher = new Pusher(import.meta.env.VITE_PUSHER_APP_KEY, {
          cluster: import.meta.env.VITE_PUSHER_CLUSTER,
        });

        const channel = pusher.subscribe("candidate-public");

        channel.bind("notification.created", (data: ApiNotification) => {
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
        });

        (window as { _candidatePusher?: boolean })._candidatePusher = true;
      }
    },

    markNotificationAsRead: async (id: string) => {
      await markCandidateNotificationAsReadService(id);
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, read: true } : n
        ),
      }));
    },

    markAllNotificationsAsRead: async () => {
      await markCandidateAllNotificationsAsReadService();
      set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, read: true })),
      }));
    },

    deleteNotification: async (id: string) => {
      await deleteCandidateNotificationService(id);
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }));
    },

    clearNotifications: async () => {
      await clearCandidateNotificationsService();
      set({ notifications: [] });
    },
  }))
);
