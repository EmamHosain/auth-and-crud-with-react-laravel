import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>; // Optional loader

  if (user) return <Navigate to="/auth/home" replace />;

  return <Outlet />; // Render the child routes
}
