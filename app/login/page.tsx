"use client";

import { useState } from "react";
import Image from "next/image";

export default function LoginPage() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e:any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    console.log(form);
    alert("Login Attempted");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 p-6">

      {/* Login Card */}
      <div className="w-full max-w-md backdrop-blur-xl bg-white/80 dark:bg-zinc-900/80 p-8 rounded-2xl shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="https://media.licdn.com/media/AAYQAQSOAAgAAQAAAAAAAB-zrMZEDXI2T62PSuT6kpB6qg.png"
            alt="logo"
            width={60}
            height={60}
            className="rounded-lg"
          />
        </div>

        <h1 className="text-3xl font-bold text-center mb-2 dark:text-white">
          Welcome Back
        </h1>

        <p className="text-center text-zinc-500 mb-8">
          Login to your account
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-white">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-white">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end text-sm">
            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t"></div>
          <span className="px-3 text-sm text-zinc-500">or</span>
          <div className="flex-1 border-t"></div>
        </div>

        {/* Social Login */}
        <div className="space-y-3">

          <button className="w-full border py-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition">
            Continue with Google
          </button>

          <button className="w-full border py-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition">
            Continue with GitHub
          </button>

        </div>

        {/* Signup */}
        <p className="text-center text-sm mt-6 text-zinc-500">
          Don't have an account?
          <a href="/signup" className="text-blue-600 ml-1 hover:underline">
            Sign up
          </a>
        </p>

      </div>

    </section>
  );
}