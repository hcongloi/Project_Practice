import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  getAllEmailTemplates,
  createEmailTemplate,
  updateEmailTemplate,
  deleteEmailTemplate,
  sendEmailUsingTemplate,
  logoutUser,
} from "../api/auth";
import {
  Mail,
  Plus,
  Loader2,
  AlertCircle,
  Crown,
  Check,
  Sparkles,
  CheckCircle2,
  XCircle,
  Info,
  AlertTriangle,
  X,
} from "lucide-react";
import TemplateForm from "../components/TemplateForm";
import EmailPreview from "../components/EmailPreview";
import TemplateTable from "../components/TemplateTable";
import TestEmailModal from "../components/TestEmailModal";

const AdminEmailTemplatesPage = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [viewingTemplate, setViewingTemplate] = useState(null);
  const [showTestEmailModal, setShowTestEmailModal] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  // Auto dismiss notifications after 5 seconds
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

  const fetchData = async () => {
    setLoading(true);
    try {
      const user = await getCurrentUser();
      setCurrentUser(user);
      if (user.role !== "admin") {
        addNotification("error", "Access denied. Admin privileges required.");
        setTimeout(() => navigate("/dashboard"), 2000);
        return;
      }
      const templatesData = await getAllEmailTemplates();
      setTemplates(templatesData);
    } catch (err) {
      addNotification("error", err.detail || "Failed to fetch data.");
      if (err.status === 401) {
        logoutUser();
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingTemplate) {
        await updateEmailTemplate(editingTemplate.name, formData);
        addNotification("success", "Template updated successfully!");
      } else {
        await createEmailTemplate(formData);
        addNotification("success", "Template created successfully!");
      }
      setEditingTemplate(null);
      setViewingTemplate(null);
      await fetchData();
      setShowForm(false);
    } catch (err) {
      addNotification("error", err.detail || "Failed to save template.");
    }
  };

  const handleDelete = async (templateName) => {
    if (!window.confirm(`Are you sure you want to delete "${templateName}"?`))
      return;
    try {
      await deleteEmailTemplate(templateName);
      addNotification("success", "Template deleted successfully!");
      await fetchData();
    } catch (err) {
      addNotification("error", err.detail || "Failed to delete template.");
    }
  };

  const handleSendTestEmail = async (templateName, recipientEmail) => {
    try {
      await sendEmailUsingTemplate({
        template_name: templateName,
        recipient: recipientEmail,
      });
      addNotification("success", "Test email sent successfully!");
    } catch (err) {
      addNotification("error", err.detail || "Failed to send email.");
    }
  };

  const handleView = (template) => {
    setViewingTemplate(template);
    setEditingTemplate(null);
    setShowForm(true);
  };

  const handleEdit = (template) => {
    setEditingTemplate(template);
    setViewingTemplate(null);
    setShowForm(true);
  };

  const NotificationIcon = ({ type }) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "error":
        return <XCircle className="w-5 h-5 text-red-500" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case "info":
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const getNotificationStyles = (type) => {
    switch (type) {
      case "success":
        return "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200";
      case "error":
        return "bg-gradient-to-r from-red-50 to-rose-50 border-red-200";
      case "warning":
        return "bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200";
      case "info":
        return "bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200";
      default:
        return "bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Notifications */}
        <div className="fixed top-6 right-6 z-50 space-y-3 max-w-md">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`${getNotificationStyles(
                notification.type
              )} border-2 rounded-2xl shadow-2xl backdrop-blur-xl p-4 transform transition-all duration-300 ease-in-out animate-slide-in-right`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <NotificationIcon type={notification.type} />
                </div>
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
                  className="flex-shrink-0 p-1 hover:bg-white/50 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
              <div className="mt-3 h-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    notification.type === "success"
                      ? "bg-green-500"
                      : notification.type === "error"
                      ? "bg-red-500"
                      : notification.type === "warning"
                      ? "bg-yellow-500"
                      : "bg-blue-500"
                  } animate-progress`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Email Templates
                  </h1>
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-semibold">
                    <Crown className="w-4 h-4" />
                    Admin
                  </span>
                </div>
                <p className="text-gray-500 mt-1">
                  Manage and customize email templates
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/dashboard")}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 shadow-lg font-semibold transition-all duration-300 hover:shadow-xl"
              >
                Back to Dashboard
              </button>
              <button
                onClick={() => {
                  setEditingTemplate(null);
                  setViewingTemplate(null);
                  setShowForm(true);
                }}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:from-green-600 hover:to-teal-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 font-semibold"
              >
                <Plus className="w-5 h-5" />
                New Template
              </button>
            </div>
          </div>
        </div>

        {/* Form & Preview */}
        {showForm && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <TemplateForm
              onSubmit={handleCreateOrUpdate}
              initialData={editingTemplate || viewingTemplate}
              isEditMode={!!editingTemplate}
              isViewMode={!!viewingTemplate}
              onCancel={() => {
                setShowForm(false);
                setEditingTemplate(null);
                setViewingTemplate(null);
              }}
            />
            <EmailPreview
              htmlContent={(editingTemplate || viewingTemplate)?.body}
              templateName={(editingTemplate || viewingTemplate)?.name}
            />
          </div>
        )}

        {/* Templates Table */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                Available Templates
              </h3>
              <p className="text-sm text-gray-500">
                {templates.length} template
                {templates.length !== 1 ? "s" : ""} configured
              </p>
            </div>
          </div>

          <TemplateTable
            templates={templates}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onPreview={handleView}
            onSend={(t) => {
              setViewingTemplate(t);
              setShowTestEmailModal(true);
            }}
          />
        </div>
      </div>

      {showTestEmailModal && (editingTemplate || viewingTemplate) && (
        <TestEmailModal
          template={editingTemplate || viewingTemplate}
          onClose={() => setShowTestEmailModal(false)}
          onSend={handleSendTestEmail}
        />
      )}

      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }
        .animate-slide-in-right { animation: slide-in-right 0.3s ease-out; }
        .animate-progress { animation: progress 5s linear; }
      `}</style>
    </div>
  );
};

export default AdminEmailTemplatesPage;
