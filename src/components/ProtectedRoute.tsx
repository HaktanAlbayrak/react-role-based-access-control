import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "@tanstack/react-router";

const ProtectedRoute = ({
  children,
  permissions,
  allowGuest = false,
}: {
  children: ReactNode;
  permissions?: string[];
  allowGuest?: boolean;
}) => {
  const { user, hasPermission } = useAuth();
  console.log(
    "🚀 ~ ProtectedRoute ~ user:",
    user,
    "Allow Guest : ",
    allowGuest
  );

  // Allow guest user if `allowGuest` is true
  if (allowGuest && !user) {
    return children;
  }

  // Redirect to login if the user is not authenticated
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Redirect to unauthorized if the user lacks required permission
  if (permissions && !permissions.every((perm) => hasPermission(perm))) {
    return <Navigate to="/unauthorized" />;
  }

  // Render the children if the user is authenticated & has permission
  return children;
};

export default ProtectedRoute;
