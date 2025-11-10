import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { CheckCircle2, XCircle, Loader2, ArrowRight } from "lucide-react";
import { verifyEmail } from "../api/auth"; // 👈 import từ auth.js

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");
  const token = searchParams.get("token");

  useEffect(() => {
    const handleVerify = async () => {
      if (!token) {
        setStatus("error");
        setMessage(
          "Invalid verification link. Please check your email and try again."
        );
        return;
      }

      try {
        // Gửi token về backend
        const res = await verifyEmail({ token });
        setStatus("success");
        setMessage(res.message || "Your email has been verified successfully!");

        // Redirect sau 3s
        setTimeout(() => navigate("/login"), 5000);
      } catch (err) {
        setStatus("error");
        setMessage(
          err.detail ||
            "Verification failed. The link may be expired or invalid."
        );
      }
    };

    handleVerify();
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            {status === "loading" && (
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <Loader2 className="w-10 h-10 text-white animate-spin" />
              </div>
            )}
            {status === "success" && (
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
            )}
            {status === "error" && (
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <XCircle className="w-10 h-10 text-white" />
              </div>
            )}
          </div>

          <h2
            className={`text-3xl font-bold mb-4 bg-gradient-to-r ${
              status === "loading"
                ? "from-indigo-600 to-purple-600"
                : status === "success"
                ? "from-green-600 to-teal-600"
                : "from-red-600 to-pink-600"
            } bg-clip-text text-transparent`}
          >
            {status === "loading" && "Verifying Email..."}
            {status === "success" && "Email Verified!"}
            {status === "error" && "Verification Failed"}
          </h2>

          <p className="text-gray-600 mb-8">{message}</p>

          {status === "success" && (
            <div className="space-y-4">
              <p className="text-gray-500 text-sm">
                Redirecting to login page...
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-teal-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Go to Login
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          )}

          {status === "error" && (
            <div className="space-y-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Register Again
                <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="text-gray-500 text-sm">
                or{" "}
                <Link
                  to="/login"
                  className="text-indigo-600 hover:underline font-medium"
                >
                  Back to Login
                </Link>
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-white/80 text-sm mt-6">
          © 2025 Your Company. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default VerifyEmail;
