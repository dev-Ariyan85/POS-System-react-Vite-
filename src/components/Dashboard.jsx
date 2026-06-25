import { DollarSign, ShoppingBag, Users, Package, Plus, FileText, ArrowUpRight } from "lucide-react";

export default function Dashboard({ onNavigate }) {
  const stats = [
    { label: "Total Revenue", value: "$128,430", change: "+12.5%", color: "text-emerald-500", icon: DollarSign, bg: "bg-emerald-500/10" },
    { label: "Total Orders", value: "1,842", change: "+8.2%", color: "text-emerald-500", icon: ShoppingBag, bg: "bg-blue-500/10" },
    { label: "Total Customers", value: "5,340", change: "+3.1%", color: "text-emerald-500", icon: Users, bg: "bg-purple-500/10" },
    { label: "Total Products", value: "2,156", change: "+5.7%", color: "text-emerald-500", icon: Package, bg: "bg-orange-500/10" },
  ]

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</span>
                <div className={`p-2 rounded-xl ${stat.bg}`}>
                  <Icon className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">{stat.value}</p>
                <span className={`text-xs font-semibold px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/30 ${stat.color} flex items-center gap-0.5`}>
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Sales Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm p-6 transition-colors">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Weekly Sales</h3>
            <span className="text-xs text-slate-400 dark:text-slate-500">Last 7 days</span>
          </div>
          <div className="flex items-end gap-3 h-52 pt-4">
            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group h-full justify-end">
                <div className="w-full relative flex justify-center group">
                  {/* Tooltip on Hover */}
                  <span className="absolute -top-8 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-sm">
                    {h}%
                  </span>
                  <div
                    className="w-full bg-indigo-600 dark:bg-indigo-500 rounded-t-lg transition-all duration-300 group-hover:bg-indigo-500 dark:group-hover:bg-indigo-400 shadow-[0_4px_12px_rgba(79,70,229,0.1)]"
                    style={{ height: `${h}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm p-6 transition-colors">
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-5">Quick Actions</h3>
          <div className="space-y-3">
            {[
              { name: "New Sale", icon: Plus, section: "sales", sub: "sales-list" },
              { name: "Add Product", icon: Package, section: "products", sub: "all-products" },
              { name: "Create Purchase Order", icon: FileText, section: "purchases", sub: "purchase-orders" },
              { name: "View Reports", icon: ArrowUpRight, section: "reports", sub: "sales-report" },
            ].map((action) => {
              const ActionIcon = action.icon;
              return (
                <button
                  key={action.name}
                  onClick={() => onNavigate?.(action.section, action.sub)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 hover:bg-indigo-50 dark:bg-slate-700/30 dark:hover:bg-indigo-950/20 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <ActionIcon className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400" />
                    <span>{action.name}</span>
                  </div>
                  <span className="text-xs opacity-0 group-hover:opacity-100 text-indigo-500 transition-opacity">➔</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="mt-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm p-6 transition-colors">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Recent Orders</h3>
          <button className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/80 text-slate-400 dark:text-slate-500">
                <th className="text-left pb-3 px-3 font-medium">Order</th>
                <th className="text-left pb-3 px-3 font-medium">Customer</th>
                <th className="text-left pb-3 px-3 font-medium">Status</th>
                <th className="text-right pb-3 px-3 font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {[
                { order: "#ORD-001", customer: "John Doe", status: "Completed", total: "$156.00" },
                { order: "#ORD-002", customer: "Jane Smith", status: "Pending", total: "$89.00" },
                { order: "#ORD-003", customer: "Bob Wilson", status: "Processing", total: "$234.50" },
                { order: "#ORD-004", customer: "Alice Brown", status: "Completed", total: "$67.00" },
              ].map((row) => (
                <tr key={row.order} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors group">
                  <td className="py-3.5 px-3 font-medium text-slate-800 dark:text-slate-200">{row.order}</td>
                  <td className="py-3.5 px-3 text-slate-600 dark:text-slate-400">{row.customer}</td>
                  <td className="py-3.5 px-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      row.status === "Completed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" :
                      row.status === "Pending" ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400" :
                      "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        row.status === "Completed" ? "bg-emerald-500" :
                        row.status === "Pending" ? "bg-amber-500" : "bg-blue-500"
                      }`} />
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right text-slate-800 dark:text-slate-200 font-semibold">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}