import { toast } from "react-toastify";
import { UserCheck } from "lucide-react";


export const loginToast = (userData) => {
    toast.success(
        <div className="flex items-center gap-2">
            <UserCheck size={18} />
            <span>Welcome back, {userData.name}</span>
        </div>, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeButton: false,
        style: {
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "#fff",
            borderRadius: "12px",
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: "500"
        }
    });
}


