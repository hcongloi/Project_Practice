import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getAllUsers, logoutUser } from "../api/auth";
import {
  Users,
  Mail,
  BarChart,
  Calendar,
  Shield,
  Activity,
  ChevronRight,
  Crown,
  Loader2,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Sparkles,
  UserCheck,
  UserX,
} from "lucide-react";

const UserTable = ({ users }) => {
  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200 bg-gray-50">
            <th className="text-left py-4 px-6 font-semibold text-gray-700">
              User
            </th>
            <th className="text-left py-4 px-6 font-semibold text-gray-700">
              Email
            </th>
            <th className="text-left py-4 px-6 font-semibold text-gray-700">
              Role
            </th>
            <th className="text-left py-4 px-6 font-semibold text-gray-700">
              Status
            </th>
            <th className="text-left py-4 px-6 font-semibold text-gray-700">
              Joined
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr
              key={index}
              className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200"
            >
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${
                      user.role === "admin"
                        ? "bg-gradient-to-br from-purple-500 to-pink-600"
                        : "bg-gradient-to-br from-blue-500 to-cyan-600"
                    } flex items-center justify-center text-white font-bold text-sm shadow-lg`}
                  >
                    {getInitials(user.username)}
                  </div>
                  <div>
                    <span className="font-semibold text-gray-800 block">
                      {user.username}
                    </span>
                    <span className="text-xs text-gray-500">ID: {user.id}</span>
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <span className="text-gray-600">{user.email}</span>
              </td>
              <td className="py-4 px-6">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm ${
                    user.role === "admin"
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                      : "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                  }`}
                >
                  {user.role === "admin" ? (
                    <Crown className="w-3.5 h-3.5" />
                  ) : (
                    <Users className="w-3.5 h-3.5" />
                  )}
                  {user.role.toUpperCase()}
                </span>
              </td>
              <td className="py-4 px-6">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    user.is_verified
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-yellow-100 text-yellow-700 border border-yellow-200"
                  }`}
                >
                  {user.is_verified ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      Verified
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5" />
                      Pending
                    </>
                  )}
                </span>
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">
                    {new Date(user.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, gradient, iconColor }) => (
  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl hover:scale-105 transition-all duration-300">
    <div className="flex items-center gap-4">
      <div
        className={`w-14 h-14 rounded-xl ${gradient} flex items-center justify-center shadow-lg`}
      >
        <Icon className={`w-7 h-7 ${iconColor}`} />
      </div>
      <div>
        <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = await getCurrentUser();
        setCurrentUser(user);

        if (user.role === "admin") {
          const allUsers = await getAllUsers();
          setUsers(allUsers);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.detail || "Failed to load data.");

        if (
          err.status === 401 ||
          err.detail === "Could not validate credentials"
        ) {
          logoutUser();
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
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
    const emoji = hour < 12 ? "🌅" : hour < 18 ? "☀️" : "🌙";
    const greeting =
      hour < 12
        ? "Good morning"
        : hour < 18
        ? "Good afternoon"
        : "Good evening";
    return { greeting, emoji };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="relative">
            <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
            <Sparkles className="w-6 h-6 text-yellow-400 absolute top-0 right-0 animate-pulse" />
          </div>
          <p className="text-gray-600 font-semibold text-lg">
            Loading your dashboard...
          </p>
          <p className="text-gray-400 text-sm mt-2">Please wait a moment</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-red-200">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Oops! Something went wrong
            </h3>
            <p className="text-red-500 font-medium mb-6">{error}</p>
            <button
              onClick={handleLogout}
              className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:from-red-600 hover:to-pink-600 shadow-lg font-semibold transition-all transform hover:scale-105"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { greeting, emoji } = getWelcomeMessage();

  // Admin Dashboard
  if (currentUser?.role === "admin") {
    const verifiedUsers = users.filter((u) => u.is_verified).length;
    const adminUsers = users.filter((u) => u.role === "admin").length;
    const pendingUsers = users.filter((u) => !u.is_verified).length;

    return (
      <div className="w-full space-y-6">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl p-8 shadow-2xl text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                {greeting}, {currentUser?.username}! {emoji}
              </h1>
              <p className="text-purple-100 text-lg">
                Welcome to your admin control center
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center border-2 border-white/30 shadow-xl">
                <Crown className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Users}
            label="Total Users"
            value={users.length}
            gradient="bg-gradient-to-br from-blue-500 to-blue-600"
            iconColor="text-white"
          />
          <StatCard
            icon={UserCheck}
            label="Verified Users"
            value={verifiedUsers}
            gradient="bg-gradient-to-br from-green-500 to-green-600"
            iconColor="text-white"
          />
          <StatCard
            icon={Crown}
            label="Administrators"
            value={adminUsers}
            gradient="bg-gradient-to-br from-purple-500 to-purple-600"
            iconColor="text-white"
          />
          <StatCard
            icon={UserX}
            label="Pending Verification"
            value={pendingUsers}
            gradient="bg-gradient-to-br from-yellow-500 to-orange-600"
            iconColor="text-white"
          />
        </div>

        {/* Users Table */}
        {users.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">All Users</h2>
                    <p className="text-blue-100">Manage all registered users</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-xl px-4 py-2 rounded-lg border border-white/30">
                  <Users className="w-4 h-4 text-white" />
                  <span className="font-bold text-white">
                    {users.length} Users
                  </span>
                </div>
              </div>
            </div>
            <UserTable users={users} />
          </div>
        )}

        {/* Admin Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-2xl font-bold shadow-xl ring-4 ring-purple-100">
                {getInitials(currentUser.username)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {currentUser.username}
                </h2>
                <p className="text-gray-500 mt-1">Administrator Account</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold shadow-lg">
              <Crown className="w-5 h-5" />
              ADMIN
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center shadow-lg">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">
                  Email Address
                </span>
              </div>
              <p className="text-gray-800 font-semibold break-all">
                {currentUser.email}
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center shadow-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">
                  Account Role
                </span>
              </div>
              <p className="text-gray-800 font-bold uppercase">
                {currentUser.role}
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-5 border-2 border-pink-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-pink-500 flex items-center justify-center shadow-lg">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-bold text-gray-700">
                  Member Since
                </span>
              </div>
              <p className="text-gray-800 font-semibold">
                {new Date(currentUser.created_at).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // User Dashboard
  return (
    <div className="w-full space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-2xl p-8 shadow-2xl text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
              {greeting}, {currentUser?.username}! {emoji}
            </h1>
            <p className="text-blue-100 text-lg">
              Here's your personalized dashboard overview
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center border-2 border-white/30 shadow-xl">
              <Users className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={Users}
          label="Account Type"
          value="User"
          gradient="bg-gradient-to-br from-blue-500 to-blue-600"
          iconColor="text-white"
        />
        <StatCard
          icon={currentUser?.is_verified ? CheckCircle : Clock}
          label="Email Status"
          value={currentUser?.is_verified ? "Verified" : "Pending"}
          gradient={
            currentUser?.is_verified
              ? "bg-gradient-to-br from-green-500 to-green-600"
              : "bg-gradient-to-br from-yellow-500 to-orange-600"
          }
          iconColor="text-white"
        />
        <StatCard
          icon={Shield}
          label="Account Status"
          value="Active"
          gradient="bg-gradient-to-br from-purple-500 to-purple-600"
          iconColor="text-white"
        />
      </div>

      {/* User Profile Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white text-2xl font-bold shadow-xl ring-4 ring-blue-100">
              {getInitials(currentUser.username)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {currentUser.username}
              </h2>
              <p className="text-gray-500 mt-1">My Profile</p>
            </div>
          </div>
          {currentUser?.is_verified && (
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl font-bold shadow-lg">
              <CheckCircle className="w-5 h-5" />
              VERIFIED
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border-2 border-blue-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center shadow-lg">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-700">
                Email Address
              </span>
            </div>
            <p className="text-gray-800 font-semibold break-all">
              {currentUser.email}
            </p>
            {!currentUser.is_verified && (
              <p className="text-xs text-yellow-700 mt-2 font-medium flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Email not verified
              </p>
            )}
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border-2 border-purple-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center shadow-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-700">
                Account Role
              </span>
            </div>
            <p className="text-gray-800 font-bold uppercase">
              {currentUser.role}
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-5 border-2 border-pink-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-pink-500 flex items-center justify-center shadow-lg">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-700">
                Member Since
              </span>
            </div>
            <p className="text-gray-800 font-semibold">
              {new Date(currentUser.created_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="flex items-center justify-between p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 hover:shadow-xl hover:scale-105 transition-all duration-300 group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-gray-800">Edit Profile</span>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
          </button>

          <button className="flex items-center justify-between p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border-2 border-purple-200 hover:shadow-xl hover:scale-105 transition-all duration-300 group">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-gray-800">Security Settings</span>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
          </button>
        </div>
      </div>

      {/* Account Overview */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">Account Overview</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-lg ${
                  currentUser.is_verified ? "bg-green-500" : "bg-yellow-500"
                } flex items-center justify-center shadow-lg`}
              >
                {currentUser.is_verified ? (
                  <CheckCircle className="w-6 h-6 text-white" />
                ) : (
                  <Clock className="w-6 h-6 text-white" />
                )}
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg">
                  Email Verification
                </p>
                <p className="text-sm text-gray-600">
                  {currentUser.is_verified
                    ? "Your email has been verified successfully"
                    : "Please verify your email address"}
                </p>
              </div>
            </div>
            <span
              className={`px-4 py-2 rounded-xl text-sm font-bold shadow-lg ${
                currentUser.is_verified
                  ? "bg-green-500 text-white"
                  : "bg-yellow-500 text-white"
              }`}
            >
              {currentUser.is_verified ? "✓ Complete" : "⏳ Pending"}
            </span>
          </div>

          <div className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg">
                  Account Security
                </p>
                <p className="text-sm text-gray-600">
                  Your account is protected and secure
                </p>
              </div>
            </div>
            <span className="px-4 py-2 rounded-xl text-sm font-bold bg-green-500 text-white shadow-lg">
              ✓ Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
