import React, { useState, useEffect } from "react";
import { FileText, X, Check } from "lucide-react";

const TemplateForm = ({
  onSubmit,
  initialData,
  isEditMode,
  isViewMode,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    body: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        subject: initialData.subject || "",
        body: initialData.body || "",
      });
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isViewMode) onSubmit(formData);
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">
              {isEditMode
                ? "Edit Template"
                : isViewMode
                ? "Template Preview"
                : "Create New Template"}
            </h3>
            <p className="text-sm text-gray-500">
              {isViewMode
                ? "Preview your email template"
                : "Configure your email template"}
            </p>
          </div>
        </div>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Cancel"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Template Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
            placeholder="welcome_email"
            disabled={isEditMode || isViewMode}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Subject
          </label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
            placeholder="Welcome to our platform!"
            disabled={isViewMode}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Body (HTML)
          </label>
          <textarea
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all font-mono text-sm"
            rows="8"
            placeholder="<h1>Hello {{name}}</h1>"
            disabled={isViewMode}
            required
          />
        </div>

        {!isViewMode && (
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" />
            {isEditMode ? "Update Template" : "Create Template"}
          </button>
        )}
      </form>
    </div>
  );
};

export default TemplateForm;
