import React, { useState, useEffect } from "react";
import {
  Crown,
  LayoutDashboard,
  Users,
  Mail,
  BarChart,
  Inbox,
  FolderOpen,
  Settings,
  LogOut,
  Menu,
  ChevronLeft,
  User,
  Shield,
} from "lucide-react";
import { logoutUser, getCurrentUser } from "../api/auth";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ currentPage, onNavigate, isCollapsed, onToggle }) => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCurrentUser();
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

  const isAdmin = currentUser?.role === "admin";

  // Menu items based on role
  const menuItems = [
    {
      id: "dashboard",
      icon: LayoutDashboard,
      label: "Dashboard",
      roles: ["user", "admin"],
    },
    {
      id: "email-templates",
      icon: Mail,
      label: "Email Templates",
      roles: ["admin"],
    },
    {
      id: "profile",
      icon: User,
      label: "Profile",
      roles: ["user", "admin"],
    },
    {
      id: "users",
      icon: Users,
      label: "Users",
      roles: ["admin"],
    },
  ];

  // Filter menu items based on user role
  const filteredMenuItems = menuItems.filter((item) =>
    item.roles.includes(currentUser?.role)
  );

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const getRoleIcon = () => {
    return isAdmin ? Crown : User;
  };

  const getRoleBadge = () => {
    if (isAdmin) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-md text-xs font-semibold">
          <Crown className="w-3 h-3" />
          Admin
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-md text-xs font-semibold">
        <User className="w-3 h-3" />
        User
      </span>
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

  if (loading) {
    return (
      <div
        className={`${
          isCollapsed ? "w-20" : "w-64"
        } bg-white/90 backdrop-blur-xl border-r border-gray-200 transition-all duration-300 flex items-center justify-center h-screen`}
      >
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const RoleIcon = getRoleIcon();

  return (
    <div
      className={`${
        isCollapsed ? "w-20" : "w-64"
      } bg-white/90 backdrop-blur-xl border-r border-gray-200 transition-all duration-300 flex flex-col h-screen`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl ${
                  isAdmin
                    ? "bg-gradient-to-br from-purple-500 to-pink-600"
                    : "bg-gradient-to-br from-blue-500 to-cyan-600"
                } flex items-center justify-center shadow-lg`}
              >
                <RoleIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-gray-800">
                  {isAdmin ? "Admin Panel" : "User Panel"}
                </h2>
                <p className="text-xs text-gray-500">v2.0</p>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div
              className={`w-10 h-10 rounded-xl ${
                isAdmin
                  ? "bg-gradient-to-br from-purple-500 to-pink-600"
                  : "bg-gradient-to-br from-blue-500 to-cyan-600"
              } flex items-center justify-center shadow-lg mx-auto`}
            >
              <RoleIcon className="w-6 h-6 text-white" />
            </div>
          )}
          <button
            onClick={onToggle}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isCollapsed ? (
              <Menu className="w-5 h-5 text-gray-800" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-gray-800" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? isAdmin
                    ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg"
                    : "bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!isCollapsed && (
                <span className="font-medium">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        {/* <div
          className={`flex items-center gap-3 ${
            isCollapsed ? "justify-center" : ""
          }`}
        >
          <div
            className={`w-10 h-10 rounded-full ${
              isAdmin
                ? "bg-gradient-to-br from-purple-500 to-pink-600"
                : "bg-gradient-to-br from-green-500 to-teal-600"
            } flex items-center justify-center text-white font-bold text-sm shadow-lg`}
          >
            {getInitials(currentUser?.username || currentUser?.email)}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-800 text-sm truncate">
                {currentUser?.username || "User"}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {currentUser?.email}
              </p>
              <div className="mt-1">{getRoleBadge()}</div>
            </div>
          )}
        </div> */}
        <button
          onClick={handleLogout}
          className={`mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors ${
            isCollapsed ? "px-2" : ""
          }`}
        >
          <LogOut className="w-4 h-4" />
          {!isCollapsed && <span className="font-medium text-sm">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
