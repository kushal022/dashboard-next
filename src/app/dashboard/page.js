// app/dashboard/page.js
import Card from "@/components/Card";
import SalesChart from "@/components/SalesChart";

export default function DashboardPage() {
  // sample data (replace with real API fetch later)
  const stats = {
    users: 1248,
    orders: 389,
    revenue: "$28,430",
    products: 128
  };

  const monthly = [
    { month: "Jan", revenue: 2400 },
    { month: "Feb", revenue: 3200 },
    { month: "Mar", revenue: 2800 },
    { month: "Apr", revenue: 3500 },
    { month: "May", revenue: 4200 },
    { month: "Jun", revenue: 3800 },
    { month: "Jul", revenue: 4600 },
    { month: "Aug", revenue: 5200 },
    { month: "Sep", revenue: 4800 },
    { month: "Oct", revenue: 5300 },
    { month: "Nov", revenue: 5900 },
    { month: "Dec", revenue: 6200 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <div className="text-sm text-gray-500 dark:text-gray-300">Welcome back 👋</div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-[100%]">
        <Card title="Total Users" value={stats.users} delta="+4.5%">
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">Users joined in last 30 days</div>
        </Card>

        <Card title="Orders" value={stats.orders} delta="+2.1%">
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">Orders placed in last 7 days</div>
        </Card>

        <Card title="Revenue" value={stats.revenue} delta="+8.8%">
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">Monthly revenue</div>
        </Card>

        <Card title="Products" value={stats.products} delta="-0.5%">
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">Active SKUs</div>
        </Card>
      </div>

      {/* Charts + recent orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-transparent">
            <div className="text-sm text-gray-500 dark:text-gray-300 mb-3">Sales (Monthly)</div>
            <SalesChart data={monthly} />
          </div>
        </div>

        <div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">Recent Orders</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">View all</div>
            </div>

            <ul className="space-y-3">
              <li className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">#1023</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">2 items • 20m ago</div>
                </div>
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-200">$89</div>
              </li>

              <li className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">#1022</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">1 item • 3h ago</div>
                </div>
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-200">$29</div>
              </li>

              <li className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">#1019</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">5 items • 2d ago</div>
                </div>
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-200">$199</div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
