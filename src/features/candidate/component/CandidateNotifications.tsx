import { Bell, X } from "lucide-react";
import { useEffect } from "react";
import { useCandidateNavbarStore } from "../hooks/useCandidateNavbarStore";

export const CandidateNotifications = () => {
  const {
    notifications,
    showNotifications,
    toggleNotifications,
    initializeNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
    clearNotifications,
  } = useCandidateNavbarStore();

  useEffect(() => {
    initializeNotifications();
  }, [initializeNotifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative mt-2">
      <button
        onClick={toggleNotifications}
        className="relative cursor-pointer hover:text-red-800 transition-colors"
        aria-label="Notifications"
      >
        <Bell size={20} className="bell-icon" />
        {unreadCount > 0 && (
          <span className="unread-badge absolute -top-1 -right-1 h-5 w-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center shadow-lg font-bold">
            {unreadCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="notification-dropdown absolute right-0 mt-2 w-80 bg-white shadow-2xl rounded-xl z-[9999] overflow-hidden border border-gray-200">
          <div className="flex justify-between items-center p-4 border-b bg-gradient-to-r from-red-50 to-white">
            <span className="font-semibold text-gray-800 text-base">Notifications</span>
            <div className="flex gap-3">
              <button
                onClick={markAllNotificationsAsRead}
                className="text-xs text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 font-medium"
              >
                Mark All as Read
              </button>
              <button
                onClick={clearNotifications}
                className="text-xs text-red-700 hover:text-red-800 hover:underline transition-colors duration-200 font-medium"
              >
                Clear All
              </button>
            </div>
          </div>

          <div className="overflow-y-auto max-h-80">
            {notifications.length > 0 ? (
              notifications.map((n, index) => (
                <div
                  key={n.id}
                  className={`notification-item px-4 py-3 border-b border-gray-400 last:border-b-0 ${
                    !n.read
                      ? "bg-gradient-to-r from-red-50 to-pink-50"
                      : "bg-white hover:bg-gray-50"
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div
                      onClick={() => markNotificationAsRead(n.id)}
                      className="flex-1 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        {!n.read && (
                          <span className="h-2 w-2 bg-red-600 rounded-full flex-shrink-0"></span>
                        )}
                        <p className="text-sm font-semibold text-gray-800">{n.title}</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                        {n.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">{n.time}</p>
                    </div>

                    <button
                      onClick={() => deleteNotification(n.id)}
                      className="delete-btn text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-100 flex-shrink-0"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <Bell size={48} className="mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500 font-medium">No notifications</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};