import { useState } from "react";
import { DollarSign, ShoppingBag, TrendingUp, Calendar, Download, BarChart3, ChevronLeft, ChevronRight, Eye } from "lucide-react";

const monthlySales = [
  { month: "Jan", sales: 45000, orders: 120 },
  { month: "Feb", sales: 52000, orders: 145 },
  { month: "Mar", sales: 48000, orders: 132 },
  { month: "Apr", sales: 61000, orders: 168 },
  { month: "May", sales: 58000, orders: 155 },
  { month: "Jun", sales: 72000, orders: 190 },
];

const recentSales = [
  { id: 1, invoice: "INV-2026-001", customer: "Ariyan Ahmed", amount: 1250, date: "25 Jun 2026", status: "Completed" },
  { id: 2, invoice: "INV-2026-002", customer: "Walk-in Customer", amount: 800, date: "24 Jun 2026", status: "Completed" },
  { id: 3, invoice: "INV-2026-003", customer: "Rahat Khan", amount: 4750, date: "24 Jun 2026", status: "Pending" },
  { id: 4, invoice: "INV-2026-004", customer: "Jane Smith", amount: 620, date: "23 Jun 2026", status: "Completed" },
  { id: 5, invoice: "INV-2026-005", customer: "Anik Rahman", amount: 1500, date: "22 Jun 2026", status: "Completed" },
];

export default function SalesReport() {
  const totalSales = monthlySales.reduce((s, m) => s + m.sales, 0);
  const totalOrders = monthlySales.reduce((s, m) => s + m.orders, 0);

  const stats = [
    { label: "Total Sales", value: `৳${totalSales.toLocaleString()}`, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Total Orders", value: totalOrders, icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Avg. Order Value", value: `৳${Math.round(totalSales / totalOrders).toLocaleString()}`, icon: TrendingUp, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "This Month", value: `৳${monthlySales[monthlySales.length - 1].sales.toLocaleString()}`, icon: Calendar, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  const maxSale = Math.max(...monthlySales.map((m) => m.sales));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 transition-all hover:shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Monthly Sales Trend</h3>
            <div className="flex items-center gap-2">
              <select className="bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-xs text-slate-600 dark:text-slate-300">
                <option>2026</option>
              </select>
              <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-end gap-2 h-44">
            {monthlySales.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">৳{(m.sales / 1000).toFixed(1)}k</span>
                <div
                  className="w-full bg-gradient-to-t from-indigo-500 to-indigo-400 rounded-t-md transition-all duration-200 group-hover:from-indigo-400 group-hover:to-indigo-300"
                  style={{ height: `${(m.sales / maxSale) * 100}%` }}
                />
                <span className="text-[10px] font-medium text-slate-400">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Order Distribution</h3>
            <BarChart3 className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-3">
            {monthlySales.map((m) => (
              <div key={m.month} className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-500 w-7">{m.month}</span>
                <div className="flex-1 bg-slate-100 dark:bg-slate-700/60 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all"
                    style={{ width: `${(m.orders / Math.max(...monthlySales.map((x) => x.orders))) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 w-10 text-right">{m.orders}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Recent Sales</h3>
          <button className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Invoice</th>
                <th className="text-left py-3 px-4">Customer</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-right py-3 px-4">Amount</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {recentSales.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4 font-mono font-semibold text-indigo-600 dark:text-indigo-400 text-xs">{s.invoice}</td>
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{s.customer}</td>
                  <td className="py-3 px-4 text-xs text-slate-400">{s.date}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">৳{s.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      s.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
