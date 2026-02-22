import { Navigate,useNavigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
const navigrate = useNavigate();
  if (loading) return <div>Loading...</div>; 

  if (!user) return navigrate('/login');

  return <Outlet />; 
}
