// src/components/ProtectedRoute.jsx
// Protects routes that require authentication

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";

// Props: children — the component to render if authenticated
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show loader while checking auth state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <Loader message="Checking authentication..." />
      </div>
    );
  }

  // If not logged in, redirect to login and remember the intended page
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Render the protected children if authenticated
  return children;
}

export default ProtectedRoute;
