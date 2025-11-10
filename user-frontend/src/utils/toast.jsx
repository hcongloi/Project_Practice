import toast from "react-hot-toast";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

export const showToast = (status, message) => {
  toast.custom((t) => {
    let bgColor = "";
    let Icon = null;

    switch (status) {
      case "success":
        bgColor = "bg-green-600";
        Icon = CheckCircle2;
        break;
      case "error":
        bgColor = "bg-red-600";
        Icon = XCircle;
        break;
      case "warning":
        bgColor = "bg-yellow-500 text-black";
        Icon = AlertTriangle;
        break;
      default:
        bgColor = "bg-gray-600";
        Icon = null;
    }

    return (
      <div
        className={`${
          t.visible ? "animate-enter" : "animate-leave"
        } ${bgColor} text-white px-4 py-3 rounded-xl flex items-center gap-2 shadow-lg`}
      >
        {Icon && <Icon className="w-5 h-5" />}
        <span>{message}</span>
      </div>
    );
  });
};
