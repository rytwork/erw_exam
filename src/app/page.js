"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div
        className="hidden md:flex w-1/2 relative text-white"
        style={{
          backgroundImage: "url('/ERW.png')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 p-10 flex flex-col justify-end">

          <h1 className="text-3xl font-bold mb-3">
            Join ERW Exams Platform
          </h1>

          <p className="text-lg mb-4">
            Smart Online Examination System
          </p>

          <div className="space-y-2 text-sm">

            <p>✔ Secure Exams</p>
            <p>✔ Live Proctoring</p>
            <p>✔ Instant Results</p>

          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50">

        <div className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]">

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src="/ERW.png"
              className="h-20 object-contain"
              alt="ERW Logo"
            />
          </div>

          {/* Title */}
          <h2 className="text-center text-2xl font-bold text-gray-800 mb-2">
            Welcome to ERW Exams
          </h2>

          <p className="text-center text-sm text-gray-500 mb-6">
            Sign in to continue
          </p>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email address"
              className="
          w-full
          px-4 py-3
          rounded-lg
          border
          border-gray-300
          text-sm
          bg-white
          text-gray-800
          focus:outline-none
          focus:ring-2
          focus:ring-purple-500
          focus:border-purple-500
          transition
        "
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              className="
          w-full
          px-4 py-3
          rounded-lg
          border
          border-gray-300
          text-sm
          bg-white
          text-gray-800
          focus:outline-none
          focus:ring-2
          focus:ring-purple-500
          focus:border-purple-500
          transition
        "
            />
          </div>

          {/* Login Button */}
          <button
            className="
        w-full
        py-3
        rounded-lg
        text-white
        font-semibold
        tracking-wide
        transition
        hover:opacity-90
        active:scale-95
      "
            style={{
              background:
                "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
            }}
          >
            Sign In
          </button>

          {/* Footer */}
          <p className="text-xs text-center mt-6 text-gray-400">
            © {new Date().getFullYear()} ERW Exams
          </p>

        </div>

      </div>



    </div>
  );
}
