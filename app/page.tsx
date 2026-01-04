"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

const SIGN_IN_MUTATION = `
mutation SignIn($email: String!, $password: String!) {
  signIn(email: $email, password: $password) {
    user {
      id
      email
      name
      fullname
      roles
    }
  }
}
`;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/graphql", {
        method: "POST",
        credentials: "include", // ensures cookie auth works
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: SIGN_IN_MUTATION,
          variables: { email, password },
        }),
      });

      const json = await res.json();

      if (json.errors) {
        setError(json.errors[0].message);
        return;
      }

      const user = json.data.signIn.user;
      console.log("Logged in user:", user); // Optional: check roles and info

      router.push("/dashboard"); // Redirect after login
    } catch (err) {
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-6 border p-6 rounded shadow-md bg-white"
      >
        <h1 className="text-2xl font-semibold text-center">Sign In</h1>

        {error && <p className="text-red-600 text-sm text-center">{error}</p>}

        {/* Email Field */}
        <div className="flex items-center border rounded p-2 focus-within:ring focus-within:ring-indigo-200">
          <Mail className="w-5 h-5 text-gray-400 mr-2" />
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full outline-none"
          />
        </div>

        {/* Password Field */}
        <div className="flex items-center border rounded p-2 focus-within:ring focus-within:ring-indigo-200">
          <Lock className="w-5 h-5 text-gray-400 mr-2" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="ml-2 text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
