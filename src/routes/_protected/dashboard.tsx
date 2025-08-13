import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "../../context/AuthContext";
import ProtectedRoute from "../../components/ProtectedRoute";

export const Route = createFileRoute("/_protected/dashboard")({
  component: () => (
    <ProtectedRoute allowGuest>
      <RouteComponent />
    </ProtectedRoute>
  ),
});

function RouteComponent() {
  const { user } = useAuth();
  return (
    <div className="p-10 flex flex-col gap-2">
      {user ? (
        <>
          <h2 className="text-4xl font-bold mb-2">
            Welcome, {user?.username}!
          </h2>
          <p className="text-gray-800">Role: {user?.role}</p>
        </>
      ) : (
        <>
          <h2 className="text-4xl font-bold mb-2">Welcome, Guest!</h2>
          <p className="text-gray-800">No role assigned to you</p>
        </>
      )}
    </div>
  );
}
