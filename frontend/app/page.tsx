"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

type ApiResponse = {
  success: boolean;
  message?: string;
};

export default function LoginPage() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult({ status: "idle", message: "" });

    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data: ApiResponse = await res.json();

      if (res.ok && data.success) {
        setResult({
          status: "success",
          message: data.message ?? "Login successful",
        });
        setTimeout(() => {
          router.push("/map_details");
        }, 750); // short delay to show welcome message
      } else {
        setResult({
          status: "error",
          message: data.message ?? "Login failed",
        });
      }
    } catch (err) {
      setResult({
        status: "error",
        message: err instanceof Error ? err.message : "Network error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-2xl font-semibold mb-4 text-center">
          Assignment 11 Optional
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-200 p-2"
              placeholder="Enter username"
              disabled={loading}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-200 p-2"
              placeholder="Enter password"
              disabled={loading}
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md bg-blue-600 text-white font-medium disabled:opacity-60 hover:bg-blue-700 transition"
          >
            {loading ? "Submitting..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4 min-h-[2rem] text-center">
          {result.status === "success" && (
            <div className="text-green-700 font-medium">
              {result.message}
            </div>
          )}
          {result.status === "error" && (
            <div className="text-red-700 font-medium">
              {result.message}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
