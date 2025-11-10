import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Bell,
  User,
  Crown,
  Shield,
  X,
  AlertCircle,
} from "lucide-react";
import { getCurrentUser } from "../api/auth";

const Topbar = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const user = await getCurrentUser();
      setCurrentUser(user);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    } finally {
      setLoading(false);
    }
  };

  // Check if user is not verified
  const hasUnverifiedNotification = currentUser && !currentUser.is_verified;
  const notificationCount = hasUnverifiedNotification ? 1 : 0;

  const isAdmin = currentUser?.role === "admin";

  const getRoleIcon = () => {
    return isAdmin ? (
      <Crown className="w-4 h-4 text-purple-600" />
    ) : (
      <User className="w-4 h-4 text-blue-600" />
    );
  };

  const getRoleBadge = () => {
    if (isAdmin) {
      return (
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-semibold shadow-md">
          <Crown className="w-3.5 h-3.5" />
          <span>Admin</span>
        </div>
      );
    }
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-xs font-semibold shadow-md">
        <User className="w-3.5 h-3.5" />
        <span>User</span>
      </div>
    );
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          {/* <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={
                isAdmin ? "Search templates, users, settings..." : "Search..."
              }
              className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
            />
          </div> */}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 ml-6">
          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-colors group"
            >
              <Bell className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50">
                {/* Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-800">
                      Notifications
                    </h3>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Notification Content */}
                <div className="p-4">
                  {hasUnverifiedNotification ? (
                    <div className="flex gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-800 mb-1">
                          Account Not Verified
                        </h4>
                        <p className="text-sm text-gray-600 mb-3">
                          Please verify your email address to unlock all
                          features and secure your account.
                        </p>
                        <button className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium rounded-lg transition-colors">
                          Verify Email
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">
                        No notifications
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        You're all caught up!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Info */}
          {loading ? (
            <div className="flex items-center gap-3">
              <div className="animate-pulse">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
              </div>
              <div className="animate-pulse space-y-2">
                <div className="h-3 w-24 bg-gray-200 rounded"></div>
                <div className="h-2 w-16 bg-gray-200 rounded"></div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              {/* User Avatar */}
              <div
                className={`w-10 h-10 rounded-full ${
                  isAdmin
                    ? "bg-gradient-to-br from-purple-500 to-pink-600"
                    : "bg-gradient-to-br from-blue-500 to-cyan-600"
                } flex items-center justify-center text-white font-bold text-sm shadow-lg ring-2 ring-white`}
              >
                {getInitials(currentUser?.username || currentUser?.email)}
              </div>

              {/* User Details */}
              <div className="hidden md:block">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-gray-800">
                    {getWelcomeMessage()},{" "}
                    <span className="text-blue-600">
                      {currentUser?.username || "User"}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {getRoleBadge()}
                  {currentUser?.is_verified && (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-md text-xs font-medium">
                      <Shield className="w-3 h-3" />
                      <span>Verified</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Topbar;
