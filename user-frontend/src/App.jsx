import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import AdminEmailTemplatesPage from "./pages/AdminEmailTemplatesPage";
import ProfilePage from "./pages/ProfilePage";
import UsersManagementPage from "./pages/UsersManagementPage";
import AdminLayout from "./layouts/AdminLayout";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          {/* 🌐 Public routes (Không có Sidebar/Topbar) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />

          {/* 🔐 Protected/Admin routes (Có Sidebar/Topbar) */}
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/users" element={<UsersManagementPage />} />
            <Route
              path="/admin/email-templates"
              element={<AdminEmailTemplatesPage />}
            />
          </Route>

          {/* 🌍 Default redirect */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
