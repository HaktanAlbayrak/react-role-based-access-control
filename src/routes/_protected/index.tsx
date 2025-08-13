import { createFileRoute, Navigate } from "@tanstack/react-router";
import ProtectedRoute from "../../components/ProtectedRoute";

export const Route = createFileRoute("/_protected/")({
  component: () => {
    return (
      <ProtectedRoute allowGuest>
        <Navigate to="/dashboard" />
      </ProtectedRoute>
    );
  },
});
