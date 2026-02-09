"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {

  const router = useRouter();
  const [showLogout, setShowLogout] = useState(false);

  // Handle Logout
  const handleLogout = () => {
    // Later you can also clear token/cookie here
    
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ================= HEADER ================= */}
      <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">

        {/* Logo + Name */}
        <div className="flex items-center space-x-3">

          <img
            src="/ERW.png"
            alt="ERW Logo"
            className="h-10 w-auto"
          />

          <h1 className="text-xl font-bold text-gray-800">
            ERW Exams Admin
          </h1>

        </div>

        {/* Logout */}
        <button
          onClick={() => setShowLogout(true)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
        >
          Logout
        </button>

      </header>

      {/* ================= MAIN ================= */}
      <main className="p-6">

        {/* Page Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Dashboard
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <DashboardCard
            title="Exam Categories"
            desc="Create & manage categories"
            link="/admin/categories"
            icon="📚"
          />

          <DashboardCard
            title="Manage Exams"
            desc="Add & edit exams"
            link="/admin/exams"
            icon="📝"
          />

          <DashboardCard
            title="Students"
            desc="View student list"
            link="/admin/students"
            icon="👨‍🎓"
          />

          <DashboardCard
            title="Results"
            desc="Check exam results"
            link="/admin/results"
            icon="📊"
          />

          <DashboardCard
            title="Settings"
            desc="System settings"
            link="/admin/settings"
            icon="⚙️"
          />

        </div>

      </main>

      {/* ================= LOGOUT DIALOG ================= */}
      {showLogout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl shadow-xl w-[350px] text-center">

            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Confirm Logout
            </h3>

            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-center space-x-4">

              {/* Cancel */}
              <button
                onClick={() => setShowLogout(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>

              {/* Confirm */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:opacity-90"
              >
                Logout
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

/* ================= CARD COMPONENT ================= */
function DashboardCard({ title, desc, link, icon }) {
  return (
    <Link href={link}>

      <div
        className="
          bg-white
          p-6
          rounded-xl
          shadow-md
          cursor-pointer
          transition
          hover:shadow-xl
          hover:-translate-y-1
          border-l-4
        "
        style={{
          borderColor: "rgb(101,73,133)"
        }}
      >

        <div className="text-4xl mb-3">
          {icon}
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {title}
        </h3>

        <p className="text-sm text-gray-500">
          {desc}
        </p>

      </div>

    </Link>
  );
}
