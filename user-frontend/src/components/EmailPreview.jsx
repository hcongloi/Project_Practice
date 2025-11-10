import React from "react";
import { Eye } from "lucide-react";

const EmailPreview = ({ htmlContent, templateName }) => {
  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
          <Eye className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Email Preview</h3>
          <p className="text-sm text-gray-500">
            {templateName || "Live preview of your template"}
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200 min-h-[400px] overflow-auto">
        {htmlContent ? (
          <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Select a template to preview</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailPreview;
