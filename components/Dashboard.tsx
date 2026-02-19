"use client";

import { logout } from "../actions/actions";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between bg-white px-8 py-4 shadow-sm">
        <h1 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h1>

        <button
          onClick={() => logout()}
          className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
        >
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="p-8">
        {/* Welcome Section */}
        <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome Back 👋
          </h2>
          <p className="mt-2 text-gray-600">
            You are successfully logged in. This is your protected dashboard area.
          </p>
        </section>

        {/* Example Stats Grid */}
        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500">
              Total Projects
            </h3>
            <p className="mt-2 text-3xl font-bold text-gray-800">
              12
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500">
              Active Tasks
            </h3>
            <p className="mt-2 text-3xl font-bold text-gray-800">
              28
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500">
              Messages
            </h3>
            <p className="mt-2 text-3xl font-bold text-gray-800">
              5
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
