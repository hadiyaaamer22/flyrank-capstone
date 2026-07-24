import Link from "next/link";

export default function ActiveTasksPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Active Tasks</h1>
        <div className="flex gap-3">
          <Link
            href="/tasks"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            All Tasks
          </Link>
          <Link
            href="/tasks/completed"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            Completed
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-12 text-center">
          <p className="text-gray-400 text-sm">No active tasks at the moment.</p>
        </div>
      </div>
    </div>
  );
}
