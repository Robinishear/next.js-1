"use client";

import { useState, useEffect } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // শুধু ডেমো জন্য - data change হলে দেখাবে
  useEffect(() => {
    console.log("Email:", email);
    console.log("Password:", password);
  }, [email, password]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const loginData = {
      email,
      password,
      remember,
    };

    console.log("Submitted:", loginData);

    // 👉 এখানে API call করা যাবে:
    // await fetch("/api/login", { method: "POST", body: JSON.stringify(loginData) })
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen dark">
      <div className="w-full max-w-md bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-200 mb-4">Login</h2>

        <form onSubmit={handleSubmit} className="flex flex-col">
          {/* Email */}
          <input
            type="email"
            placeholder="Email address"
            className="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 
                       focus:bg-gray-600 focus:outline-none focus:ring-1 
                       focus:ring-blue-500 transition ease-in-out duration-150"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 
                       focus:bg-gray-600 focus:outline-none focus:ring-1 
                       focus:ring-blue-500 transition ease-in-out duration-150"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Remember Me */}
          <div className="flex items-center justify-between flex-wrap">
            <label
              className="text-sm text-gray-200 cursor-pointer flex items-center"
              htmlFor="remember-me"
            >
              <input
                id="remember-me"
                type="checkbox"
                className="mr-2"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>

            <a
              className="text-sm text-blue-500 hover:underline mb-0.5"
              href="#"
            >
              Forgot password?
            </a>
          </div>

          {/* Signup Link */}
          <p className="text-white mt-4">
            Don&apos;t have an account?{" "}
            <a className="text-sm text-blue-500 hover:underline" href="#">
              Signup
            </a>
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 to-blue-500 
                       text-white font-bold py-2 px-4 rounded-md mt-4 
                       hover:bg-indigo-600 hover:to-blue-600 
                       transition ease-in-out duration-150"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
