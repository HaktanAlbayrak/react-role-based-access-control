import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { login } from "../../api";
import { useAuth } from "../../context/AuthContext";

export const Route = createFileRoute("/_auth/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username) return alert("Invalid credentials");

    if (!password) return alert("Invalid credentials");

    const user = await login(username, password);

    if (user) {
      authLogin(user);
      navigate({ to: "/dashboard" });
    } else {
      alert("Invalid credentials");
      setUsername("");
      setPassword("");
    }
  };

  return (
    <div className="flex flex-col items-center p-10">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="md:flex md:items-center mb-6">
          <label
            htmlFor="username"
            className="md:w-1/3 block text-gray-700 font-bold"
          >
            username
          </label>
          <input
            type="text"
            id="username"
            value={username}
            placeholder="Enter your username"
            onChange={(e) => setUsername(e.target.value)}
            className="md:w-2/3 border rounded w-full py-2 px-3"
          />
        </div>
        <div className="md:flex md:items-center mb-6">
          <label
            htmlFor="password"
            className="md:w-1/3 block text-gray-700 font-bold"
          >
            password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            className="md:w-2/3 border rounded w-full py-2 px-3"
          />
        </div>
        <div className="md:flex md:justify-end">
          <button
            type="submit"
            className="bg-blue-400 border rounded text-white p-2 md:w-2/3"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}
