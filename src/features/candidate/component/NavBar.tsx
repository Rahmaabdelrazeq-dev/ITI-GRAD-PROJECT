import {
  Bookmark,
  LogOut,
  MessageSquareText,
  User,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../../../context/AuthContext";
import { LogoutConfirmation } from "../../common/components/LogoutConfirmation";
import ItiHiveLogo from "../../common/components/Logo";
import { useChat } from "../../../context/ChatContext";
import { CandidateNotifications } from "./CandidateNotifications";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { logout } = useAuth();
  const { unreadMsgsCount } = useChat();

  const handleLogout = () => {
    setShowLogoutModal(false);
    logout();
  };

  return (
    <nav className="w-full  shadow-sm px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Link to="/app">
            <ItiHiveLogo />
          </Link>
          <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium m-3">
            <Link to="/app">
              <span className="cursor-pointer hover:text-red-800 transition-colors">
                Home
              </span>
            </Link>
            <Link to="reviews">
              <span className="cursor-pointer hover:text-red-800 transition-colors">
                Resume Review
              </span>
            </Link>
            <Link to="community">
              <span className="cursor-pointer hover:text-red-800 transition-colors">
                Community
              </span>
            </Link>
            {/* <Link to="channels">
              <span className="cursor-pointer hover:text-red-800 transition-colors">
                Channels
              </span>
            </Link> */}
          </div>
        </div>
        {/* Desktop Navigation Links - Hidden on small screens */}

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Desktop Icons - Hidden on small screens */}
          <div className="hidden md:flex items-center gap-4 sm:gap-6 text-gray-700">
            <Link to="myjobs">
              <Bookmark
                className="cursor-pointer hover:text-red-800 transition-colors"
                size={20}
              />
            </Link>
            <Link to="chat" className="relative">
              <MessageSquareText className="cursor-pointer hover:text-red-800 transition-colors" />
              {unreadMsgsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-800 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {unreadMsgsCount}
                </span>
              )}
            </Link>

            <CandidateNotifications />
            <Link to="profile">
              <User
                className="cursor-pointer hover:text-red-800 transition-colors"
                size={20}
              />
            </Link>
            <div className="w-px h-6 bg-gray-300" />
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowLogoutModal(true)}
                className="flex items-center gap-1 text-gray-700 hover:text-red-800 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Logout</span>
              </button>
              {showLogoutModal && (
                <LogoutConfirmation
                  onConfirm={handleLogout}
                  onCancel={() => setShowLogoutModal(false)}
                />
              )}
            </div>
          </div>
          {/* Hamburger Menu Button - Shows only on small screens */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-red-800 transition-colors p-1"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile Menu - Shows only on small screens (below md/768px) */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-col gap-4 mb-4">
            <Link to="/app">
              <span className="cursor-pointer text-gray-700 font-medium hover:text-red-800 transition-colors">
                Home
              </span>
            </Link>
            <Link to="reviews">
              <span className="cursor-pointer text-gray-700 font-medium hover:text-red-800 transition-colors">
                Resume Review
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-6 text-gray-700 py-4 border-t border-gray-200">
            <Link to="myjobs">
              <Bookmark
                className="cursor-pointer hover:text-red-800 transition-colors"
                size={20}
              />
            </Link>
            <MessageSquareText
              className="cursor-pointer hover:text-red-800 transition-colors"
              size={20}
            />

            <Link to="profile">
              <User
                className="cursor-pointer hover:text-red-800 transition-colors"
                size={20}
              />
            </Link>
          </div>
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center gap-2 text-gray-700 hover:text-red-800 transition-colors w-full"
            >
              <LogOut size={18} />
              <span className="font-medium">Logout</span>
            </button>

            {showLogoutModal && (
              <LogoutConfirmation
                onConfirm={handleLogout}
                onCancel={() => setShowLogoutModal(false)}
              />
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
