import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  updateUser,
  sendEmailUsingTemplate,
  logoutUser,
} from "../api/auth";
import {
  User,
  Mail,
  Shield,
  Calendar,
  Edit2,
  Save,
  X,
  Loader2,
  CheckCircle,
  AlertCircle,
  Crown,
  Key,
  Bell,
} from "lucide-react";

const ProfilePage = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sendingVerification, setSendingVerification] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (notifications.length > 0) {
      const timer = setTimeout(() => {
        setNotifications((prev) => prev.slice(1));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notifications]);

  const addNotification = (type, message) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, type, message }]);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const fetchUserData = async () => {
    try {
      const user = await getCurrentUser();
      setCurrentUser(user);
      setFormData({
        username: user.username,
        email: user.email,
      });
    } catch (err) {
      addNotification("error", "Failed to load profile");
      if (err.status === 401) {
        logoutUser();
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    setFormData({
      username: currentUser.username,
      email: currentUser.email,
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateUser(currentUser.id, formData);
      addNotification("success", "Profile updated successfully!");
      await fetchUserData();
      setEditing(false);
    } catch (err) {
      addNotification("error", err.detail || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleSendVerification = async () => {
    setSendingVerification(true);
    try {
      await sendEmailUsingTemplate({
        template_name: "user_verification",
        recipient: currentUser.email,
      });
      addNotification("success", "Verification email sent successfully!");
    } catch (err) {
      addNotification(
        "error",
        err.detail || "Failed to send verification email"
      );
    } finally {
      setSendingVerification(false);
    }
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

  const NotificationIcon = ({ type }) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const getNotificationStyles = (type) => {
    switch (type) {
      case "success":
        return "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200";
      case "error":
        return "bg-gradient-to-r from-red-50 to-rose-50 border-red-200";
      default:
        return "bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  const isAdmin = currentUser?.role === "admin";

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Notifications */}
      <div className="fixed top-6 right-6 z-50 space-y-3 max-w-md">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`${getNotificationStyles(
              notification.type
            )} border-2 rounded-2xl shadow-2xl backdrop-blur-xl p-4 animate-slide-in-right`}
          >
            <div className="flex items-start gap-3">
              <NotificationIcon type={notification.type} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800">
                  {notification.type.charAt(0).toUpperCase() +
                    notification.type.slice(1)}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {notification.message}
                </p>
              </div>
              <button
                onClick={() => removeNotification(notification.id)}
                className="p-1 hover:bg-white/50 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <div className="mt-3 h-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  notification.type === "success"
                    ? "bg-green-500"
                    : "bg-red-500"
                } animate-progress`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div
        className={`bg-gradient-to-r ${
          isAdmin
            ? "from-purple-500 via-pink-500 to-red-500"
            : "from-blue-500 via-cyan-500 to-teal-500"
        } rounded-2xl p-8 shadow-2xl text-white`}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Profile</h1>
            <p className="text-white/80 text-lg">
              Manage your account information
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center border-2 border-white/30 shadow-xl">
              <User className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className={`w-24 h-24 rounded-2xl ${
                isAdmin
                  ? "bg-gradient-to-br from-purple-500 to-pink-600"
                  : "bg-gradient-to-br from-blue-500 to-cyan-600"
              } flex items-center justify-center text-white text-3xl font-bold shadow-xl ring-4 ${
                isAdmin ? "ring-purple-100" : "ring-blue-100"
              }`}
            >
              {getInitials(currentUser.username)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {currentUser.username}
              </h2>
              <p className="text-gray-500 mt-1">
                {isAdmin ? "Administrator Account" : "User Account"}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {isAdmin ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-bold shadow-md">
                    <Crown className="w-3.5 h-3.5" />
                    ADMIN
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-xs font-bold shadow-md">
                    <User className="w-3.5 h-3.5" />
                    USER
                  </span>
                )}
                {currentUser.is_verified && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs font-bold border border-green-200">
                    <CheckCircle className="w-3.5 h-3.5" />
                    VERIFIED
                  </span>
                )}
              </div>
            </div>
          </div>
          {!editing && (
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 font-semibold"
            >
              <Edit2 className="w-5 h-5" />
              Edit Profile
            </button>
          )}
        </div>

        {/* Profile Information */}
        <div className="space-y-4">
          {/* Username Field */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border-2 border-blue-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center shadow-lg">
                <User className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-700">Username</span>
            </div>
            {editing ? (
              <input
                type="text"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all font-semibold"
                placeholder="Enter username"
              />
            ) : (
              <p className="text-gray-800 font-bold text-lg">
                {currentUser.username}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border-2 border-purple-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center shadow-lg">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">
                  Email Address
                </span>
              </div>
              {!currentUser.is_verified && !editing && (
                <button
                  onClick={handleSendVerification}
                  disabled={sendingVerification}
                  className="text-xs font-bold text-purple-600 hover:text-purple-700 underline disabled:opacity-50"
                >
                  {sendingVerification ? "Sending..." : "Resend Verification"}
                </button>
              )}
            </div>
            {editing ? (
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all font-semibold"
                placeholder="Enter email"
              />
            ) : (
              <p className="text-gray-800 font-bold text-lg break-all">
                {currentUser.email}
              </p>
            )}
            {!currentUser.is_verified && (
              <p className="text-xs text-yellow-700 mt-2 font-medium flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Email not verified - Please check your inbox
              </p>
            )}
          </div>

          {/* Role Field */}
          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-5 border-2 border-pink-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-pink-500 flex items-center justify-center shadow-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-700">
                Account Role
              </span>
            </div>
            <p className="text-gray-800 font-bold text-lg uppercase">
              {currentUser.role}
            </p>
          </div>

          {/* Member Since */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border-2 border-green-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center shadow-lg">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-700">
                Member Since
              </span>
            </div>
            <p className="text-gray-800 font-bold text-lg">
              {new Date(currentUser.created_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        {editing && (
          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:from-green-600 hover:to-teal-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Changes
                </>
              )}
            </button>
            <button
              onClick={handleCancel}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 shadow-lg font-semibold disabled:opacity-50"
            >
              <X className="w-5 h-5" />
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Security Section */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
            <Key className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800">
              Security Settings
            </h3>
            <p className="text-gray-500">Manage your account security</p>
          </div>
        </div>

        <button
          onClick={() => navigate("/reset-password")}
          className="w-full flex items-center justify-between p-5 bg-gradient-to-br from-red-50 to-red-100 rounded-xl border-2 border-red-200 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-red-500 flex items-center justify-center shadow-lg">
              <Key className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-lg">Change Password</p>
              <p className="text-sm text-gray-600">
                Update your password to keep your account secure
              </p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-red-200 flex items-center justify-center group-hover:bg-red-300 transition-colors">
            <span className="text-red-600 font-bold">→</span>
          </div>
        </button>
      </div>

      <style>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes progress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }

        .animate-progress {
          animation: progress 5s linear;
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;
