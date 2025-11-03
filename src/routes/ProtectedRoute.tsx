import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface Props {
  children: React.ReactNode;
  allowedRoles: string[];
}

const ProtectedRoute: React.FC<Props> = ({ children, allowedRoles }) => {
  const { user, role, loading } = useAuth();

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!user || !role || !allowedRoles.includes(role)) return <Navigate to="/login" replace />;

  return <>{children}</>;
};

export default ProtectedRoute;
