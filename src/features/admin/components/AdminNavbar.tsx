import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Bell, User, ChevronDown, X } from "lucide-react";

import { useNavbarStore } from "../../common/hooks/useNavbarStore";
import ItiHiveLogo from "../../common/components/Logo";
import { markAllNotificationsAsReadService } from "../../../lib/admin/notificationsService";

export const AdminNavbar = () => {
  const {
    showNotifications,
    notifications,
    toggleNotifications,
    closeAllDropdowns,
    initializeNotifications,
    markNotificationAsRead,
    deleteNotification,
    clearNotifications,
  } = useNavbarStore();

  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initializeNotifications();
  }, [initializeNotifications]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(e.target as Node)
      ) {
        closeAllDropdowns();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeAllDropdowns]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      <nav className="bg-red-900 shadow-md border-b border-red-950 rounded-br-3xl shadow-gray-400 px-4 sm:px-6 py-3 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <ItiHiveLogo forceWhite />

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={toggleNotifications}
                className="relative p-2 text-white hover:bg-red-950 rounded-lg transition-all duration-200"
              >
                <Bell size={20} className="bell-icon" />
                {unreadCount > 0 && (
                  <span className="unread-badge absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full shadow-lg">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-dropdown absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 max-h-96 overflow-hidden z-50">
                  <div className="flex justify-between items-center p-4 border-b bg-gradient-to-r from-red-50 to-white">
                    <span className="font-semibold text-gray-800 text-base">
                      Notifications
                    </span>
                    <div className="flex gap-3">
                      <button
                        onClick={markAllNotificationsAsReadService}
                        className="text-xs text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 font-medium"
                      >
                        Mark All as Read
                      </button>
                      <button
                        onClick={clearNotifications}
                        className="text-xs text-red-600 hover:text-red-800 hover:underline transition-colors duration-200 font-medium"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>

                  <div className="overflow-y-auto max-h-80">
                    {notifications.length ? (
                      notifications.map((n, index) => (
                        <div
                          key={n.id}
                          className={`notification-item px-4 py-3 border-b border-gray-400  last:border-b-0 ${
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
                                <p className="text-sm font-semibold text-gray-800">
                                  {n.title}
                                </p>
                              </div>
                              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                                {n.message}
                              </p>
                              <p className="text-xs text-gray-400 mt-2">
                                {n.time}
                              </p>
                            </div>

                            <button
                              onClick={() => deleteNotification(n.id)}
                              className="delete-btn text-red-700 hover:text-red-800 p-1 rounded-lg hover:bg-red-100 flex-shrink-0"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center">
                        <Bell
                          size={48}
                          className="mx-auto text-gray-300 mb-3"
                        />
                        <p className="text-gray-500 font-medium">
                          No notifications
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="hidden sm:block w-px h-6 bg-white" />

            <Link
              to="/adminlayout/profile"
              className="flex items-center gap-2 p-2 text-white hover:bg-red-950 rounded-lg transition-all duration-200"
            >
              <User size={20} />
              <span className="hidden sm:inline text-sm font-medium">
                Profile
              </span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};
