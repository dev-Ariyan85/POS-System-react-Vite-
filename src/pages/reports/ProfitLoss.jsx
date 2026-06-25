import { useState } from "react";
import { DollarSign, TrendingUp, TrendingDown, Wallet, Download, ChevronLeft, ChevronRight } from "lucide-react";

const monthlyData = [
  { month: "Jan", revenue: 45000, purchases: 32000, expenses: 8500, profit: 4500 },
  { month: "Feb", revenue: 52000, purchases: 38000, expenses: 7200, profit: 6800 },
  { month: "Mar", revenue: 48000, purchases: 35000, expenses: 7800, profit: 5200 },
  { month: "Apr", revenue: 61000, purchases: 42000, expenses: 9200, profit: 9800 },
  { month: "May", revenue: 58000, purchases: 40000, expenses: 8800, profit: 9200 },
  { month: "Jun", revenue: 72000, purchases: 48000, expenses: 10500, profit: 13500 },
];

export default function ProfitLoss() {
  const totalRevenue = monthlyData.reduce((s, m) => s + m.revenue, 0);
  const totalPurchases = monthlyData.reduce((s, m) => s + m.purchases, 0);
  const totalExpenses = monthlyData.reduce((s, m) => s + m.expenses, 0);
  const totalProfit = monthlyData.reduce((s, m) => s + m.profit, 0);

  const [page, setPage] = useState(1);
  const perPage = 4;

  const totalPages = Math.ceil(monthlyData.length / perPage);
  const paginated = monthlyData.slice((page - 1) * perPage, page * perPage);

  const stats = [
    { label: "Total Revenue", value: `৳${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Total Purchases", value: `৳${totalPurchases.toLocaleString()}`, icon: TrendingDown, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Total Expenses", value: `৳${totalExpenses.toLocaleString()}`, icon: Wallet, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Net Profit", value: `৳${totalProfit.toLocaleString()}`, icon: DollarSign, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  const maxRevenue = Math.max(...monthlyData.map((m) => m.revenue));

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

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Monthly Profit & Loss</h3>
          <div className="flex items-center gap-2">
            <select className="bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-xs text-slate-600 dark:text-slate-300">
              <option>2026</option>
            </select>
            <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex items-end gap-2 h-48 mb-2">
          {monthlyData.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <span className="text-[10px] text-emerald-600 font-semibold opacity-0 group-hover:opacity-100">+৳{(m.profit / 1000).toFixed(1)}k</span>
              <div className="w-full flex flex-col items-center gap-0.5 relative group">
                <div
                  className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-md transition-all"
                  style={{ height: `${(m.profit / maxRevenue) * 100}%` }}
                />
                <div
                  className="w-full bg-gradient-to-t from-rose-500 to-rose-400 rounded-t-md transition-all"
                  style={{ height: `${((m.purchases + m.expenses) / maxRevenue) * 100}%` }}
                />
              </div>
              <span className="text-[10px] font-medium text-slate-400 mt-1">{m.month}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 text-xs text-slate-500 pt-3 border-t border-slate-100 dark:border-slate-700/60">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500" />
            <span>Revenue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-rose-500" />
            <span>Costs</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-300" />
            <span>Profit</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Month</th>
                <th className="text-right py-3 px-4">Revenue</th>
                <th className="text-right py-3 px-4">Purchases</th>
                <th className="text-right py-3 px-4">Expenses</th>
                <th className="text-right py-3 px-4">Profit</th>
                <th className="text-center py-3 px-4">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((m) => {
                const margin = ((m.profit / m.revenue) * 100).toFixed(1);
                return (
                  <tr key={m.month} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-200">{m.month}</td>
                    <td className="py-3 px-4 text-right font-semibold text-emerald-600">৳{m.revenue.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-700 dark:text-slate-300">৳{m.purchases.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right font-semibold text-amber-600">৳{m.expenses.toLocaleString()}</td>
                    <td className={`py-3 px-4 text-right font-bold ${m.profit >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      ৳{m.profit.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        parseFloat(margin) >= 15
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                          : parseFloat(margin) >= 10
                          ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                          : "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400"
                      }`}>
                        {margin}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {monthlyData.length} months</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                  p === page
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
                }`}
              >
                {p}
              </button>
            ))}
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-600">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
