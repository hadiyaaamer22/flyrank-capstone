export default async function HealthPage() {
  const buildTime = new Date().toISOString();

  let apiStatus = "unreachable";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
      cache: "no-store",
    });
    if (res.ok) apiStatus = "ok";
  } catch {
    apiStatus = "error";
  }

  const checks = [
    { label: "Application", status: "ok" },
    { label: "External API", status: apiStatus },
    { label: "Build Time", status: buildTime },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Health Check</h1>
      <p className="text-sm text-gray-500 mb-8">
        System status and connectivity diagnostics.
      </p>

      <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
        {checks.map((check) => (
          <div key={check.label} className="flex items-center justify-between px-6 py-4">
            <span className="text-sm font-medium text-gray-700">{check.label}</span>
            <span
              className={`text-sm font-medium ${
                check.status === "ok"
                  ? "text-green-600"
                  : check.status === "error" || check.status === "unreachable"
                  ? "text-red-500"
                  : "text-gray-500"
              }`}
            >
              {check.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
