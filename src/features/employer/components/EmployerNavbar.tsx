import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Bell, User, ChevronDown, MessageSquareText } from "lucide-react";
import { useNavbarStore } from "../../common/hooks/useNavbarStore";
import ItiHiveLogo from "../../common/components/Logo";
import { useChat } from "../../../context/ChatContext";
import NotificationsList from "./NotificationList";
import { markAllNotificationsAsReadService } from "../../../lib/admin/notificationsService";

export const EmployerNavbar = () => {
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
  const { unreadMsgsCount } = useChat();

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

          <div className="flex flex-row items-center gap-4 sm:gap-6 ">
            <div className="flex relative" ref={notificationsRef}>
              {/* Notifications */}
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

              {/* Messages */}
              <Link
                to="/employerlayout/chat"
                className="relative p-2 mx-2 text-white hover:bg-red-950 rounded-lg transition-all duration-200"
              >
                <MessageSquareText size={20} />
                {unreadMsgsCount > 0 && (
                  <span className="unread-badge absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full shadow-lg">
                    {unreadMsgsCount}
                  </span>
                )}
              </Link>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <NotificationsList
                  notifications={notifications}
                  markNotificationAsRead={markNotificationAsRead}
                  deleteNotification={deleteNotification}
                  clearNotifications={clearNotifications}
                  markAllNotificationsAsRead={markAllNotificationsAsReadService}
                />
              )}
            </div>

            <div className="hidden sm:block w-px h-6 bg-white" />

            <Link
              to="/employerlayout/profile"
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
