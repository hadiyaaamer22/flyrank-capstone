import Link from "next/link";

export default function HomePage() {
  return (
    <div className="py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-900 leading-tight">
          AI Task Manager
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          A structured task management application built with Next.js and Tailwind CSS.
          Organize, track, and complete your work efficiently.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/tasks"
            className="inline-flex items-center px-5 py-2.5 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            View All Tasks
          </Link>
          <Link
            href="/tasks/active"
            className="inline-flex items-center px-5 py-2.5 rounded-md border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Active Tasks
          </Link>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-500 font-medium">All Tasks</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">—</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-500 font-medium">Active</p>
          <p className="mt-1 text-3xl font-bold text-indigo-600">—</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-500 font-medium">Completed</p>
          <p className="mt-1 text-3xl font-bold text-green-600">—</p>
        </div>
      </div>
    </div>
  );
}
