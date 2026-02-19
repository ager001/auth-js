export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center bg-linear-to-r from-blue-500 to-indigo-600 text-white px-6 py-32">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          Welcome to Your Dashboard
        </h1>
        <p className="text-lg sm:text-xl mb-8 max-w-2xl">
          Manage your projects, tasks, and messages all in one place.
          Secure, fast, and easy to use.
        </p>
        <a
          href="/login"
          className="rounded-lg bg-white text-blue-600 font-semibold px-6 py-3 shadow-lg hover:bg-gray-100 transition"
        >
          Get Started
        </a>
      </section>

      {/* Features / Cards Section */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          Features
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-2xl bg-white p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Manage Projects
            </h3>
            <p className="text-gray-600">
              Keep track of all your projects in one organized space with clear deadlines and progress tracking.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl bg-white p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Tasks & Workflow
            </h3>
            <p className="text-gray-600">
              Create, assign, and complete tasks efficiently. Monitor your team workflow effortlessly.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl bg-white p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Messaging
            </h3>
            <p className="text-gray-600">
              Stay connected with your team using secure and fast messaging directly in your dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-6 mt-auto text-center text-gray-500 text-sm shadow-inner">
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </footer>
    </div>
  );
}
