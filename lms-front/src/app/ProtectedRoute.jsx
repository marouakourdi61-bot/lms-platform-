import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth";

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const dashboardPath =
      user.role === "admin"
        ? "/admin/dashboard"
        : "/learner/dashboard";

    return <Navigate to={dashboardPath} replace />;
  }

  return children;
}

export default ProtectedRoute;