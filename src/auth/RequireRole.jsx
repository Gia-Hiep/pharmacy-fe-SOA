import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function RequireRole({ role, children }) {
  const { auth } = useAuth();
  if (!auth?.token) return <Navigate to="/login" replace />;
  if (!auth?.roles?.includes(role)) return <Navigate to="/" replace />;
  return children;
}
