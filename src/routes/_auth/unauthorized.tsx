import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/unauthorized")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="p-10 flex flex-col gap-2">
      <h2 className="text-4xl font-bold mb-2">Unauthorized Access</h2>
      <p className="text-gray-800">
        You do not have permission to view this page.
      </p>
      <Link to="/dashboard" className="text-blue-400">
        Go to Dashboard
      </Link>
      <Link to="/login" className="text-blue-400">
        Go to Login
      </Link>
    </div>
  );
}
