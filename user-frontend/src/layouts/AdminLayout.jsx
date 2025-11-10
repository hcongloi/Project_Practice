import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const AdminLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const getCurrentPage = () => {
    const path = location.pathname;
    if (path.includes("dashboard")) return "dashboard";
    if (path.includes("email-templates")) return "email-templates";
    if (path.includes("profile")) return "profile";
    if (path.includes("users")) return "users";
    return "dashboard";
  };

  const handleNavigate = (pageId) => {
    const routes = {
      dashboard: "/dashboard",
      "email-templates": "/admin/email-templates",
      profile: "/profile",
      users: "/users",
    };
    navigate(routes[pageId]);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        currentPage={getCurrentPage()}
        onNavigate={handleNavigate}
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />

        <div className="flex-1 overflow-y-auto p-6 w-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
