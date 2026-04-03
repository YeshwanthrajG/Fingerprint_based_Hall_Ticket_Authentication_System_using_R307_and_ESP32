import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

const ProtectedRoute = ({ allowedRole, children }) => {
  const { user, role } = useAuthStore();

  // 🔴 If not logged in
  if (!user) {
    return (
      <Navigate
        to={allowedRole === "admin" ? "/admin/login" : "/login"}
      />
    );
  }

  // 🔴 If role mismatch
  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;