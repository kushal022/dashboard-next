"use client";

export default function Card({ title, value, delta, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-sm transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-300">{title}</div>
          <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">{value}</div>
        </div>
        {delta && (
          <div className={`text-sm font-medium px-3 py-1 rounded-lg ${delta[0] === "+" ? "bg-green-100 text-green-700 dark:bg-green-900/30" : "bg-red-100 text-red-700 dark:bg-red-900/30"}`}>
            {delta}
          </div>
        )}
      </div>

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
