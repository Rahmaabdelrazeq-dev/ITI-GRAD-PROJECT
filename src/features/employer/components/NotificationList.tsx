import NavContainer from "./NavContainer";
import { Bell, X } from "lucide-react";
import type { NotificationsListProps } from "../../../type/admin/Notification";

const NotificationsList = ({
  notifications,
  markNotificationAsRead,
  deleteNotification,
  clearNotifications,
  markAllNotificationsAsRead,
}: NotificationsListProps) => {
  return (
    <NavContainer title="Notifications">
      <>
        {/* Header actions */}
        {notifications.length > 0 && (
          <div className="flex justify-end gap-3 px-4 py-2 border-b">
            <button
              onClick={markAllNotificationsAsRead}
              className="text-xs text-blue-600 hover:underline"
            >
              Mark all as read
            </button>
            <button
              onClick={clearNotifications}
              className="text-xs text-red-600 hover:underline"
            >
              Clear all
            </button>
          </div>
        )}

        {/* List */}
        {notifications.length ? (
          notifications.map((n, index) => (
            <div
              key={n.id}
              className={`notification-item px-4 py-3 border-b last:border-b-0 ${
                !n.read ? "bg-red-50" : "bg-white hover:bg-gray-50"
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex justify-between gap-3">
                <div
                  onClick={() => markNotificationAsRead(n.id)}
                  className="flex-1 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {!n.read && (
                      <span className="h-2 w-2 bg-red-600 rounded-full" />
                    )}
                    <p className="text-sm font-semibold text-gray-800">
                      {n.title}
                    </p>
                  </div>

                  <p className="text-xs text-gray-600 mt-1">{n.message}</p>

                  <p className="text-xs text-gray-400 mt-2">{n.time}</p>
                </div>

                <button
                  onClick={() => deleteNotification(n.id)}
                  className="delete-btn text-red-700 hover:bg-red-100 px-0.5 py-0.5 rounded m-2"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <Bell size={40} className="mx-auto text-gray-300 mb-2 bell-icon" />
            <p className="text-gray-500 font-medium">No notifications</p>
          </div>
        )}
      </>
    </NavContainer>
  );
};

export default NotificationsList;
