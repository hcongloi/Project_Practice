import React, { useState } from "react";
import { Send, Loader2, X } from "lucide-react";

const TestEmailModal = ({ template, onClose, onSend }) => {
  const [email, setEmail] = useState("");
  const [variables, setVariables] = useState("{}");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!email) {
      alert("Please enter a recipient email");
      return;
    }

    try {
      const parsedVars = JSON.parse(variables);
      setSending(true);
      await onSend(template.name, email, parsedVars);
      onClose();
    } catch {
      alert("Invalid JSON format for variables");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
              <Send className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                Send Test Email
              </h3>
              <p className="text-sm text-gray-500">{template.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Recipient Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all"
              placeholder="test@example.com"
            />
          </div>

          {/* <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Variables (JSON)
            </label>
            <textarea
              value={variables}
              onChange={(e) => setVariables(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all font-mono text-sm"
              rows="4"
              placeholder='{"name": "John", "email": "john@example.com"}'
            />
            <p className="text-xs text-gray-500 mt-1">
              Available: {template.variables || "none"}
            </p>
          </div> */}

          <button
            onClick={handleSend}
            disabled={sending}
            className="w-full py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-teal-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Test Email
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestEmailModal;
