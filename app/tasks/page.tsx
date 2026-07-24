import Link from "next/link";

export default function TasksPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">All Tasks</h1>
        <div className="flex gap-3">
          <Link
            href="/tasks/active"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            Active
          </Link>
          <Link
            href="/tasks/completed"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            Completed
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
        <div className="px-6 py-12 text-center">
          <p className="text-gray-400 text-sm">No tasks yet. Tasks will appear here.</p>
        </div>
      </div>
    </div>
  );
}
