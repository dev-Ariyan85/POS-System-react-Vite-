import { useState } from "react";
import { DollarSign, ShoppingCart, TrendingUp, Truck, Calendar, Download, ChevronLeft, ChevronRight, Eye } from "lucide-react";

const monthlyPurchases = [
  { month: "Jan", purchases: 32000, orders: 18 },
  { month: "Feb", purchases: 38000, orders: 22 },
  { month: "Mar", purchases: 35000, orders: 20 },
  { month: "Apr", purchases: 42000, orders: 25 },
  { month: "May", purchases: 40000, orders: 23 },
  { month: "Jun", purchases: 48000, orders: 28 },
];

const recentPurchases = [
  { id: 1, po: "PO-2026-001", supplier: "Philips Bangladesh", amount: 12500, date: "25 Jun 2026", status: "Received" },
  { id: 2, po: "PO-2026-002", supplier: "Transtec Ltd.", amount: 8500, date: "24 Jun 2026", status: "Pending" },
  { id: 3, po: "PO-2026-003", supplier: "BRB Cables", amount: 22000, date: "23 Jun 2026", status: "Received" },
  { id: 4, po: "PO-2026-004", supplier: "Siemens BD", amount: 18000, date: "22 Jun 2026", status: "Pending" },
  { id: 5, po: "PO-2026-005", supplier: "Bajaj Electronics", amount: 9500, date: "21 Jun 2026", status: "Received" },
];

export default function PurchaseReport() {
  const totalPurchases = monthlyPurchases.reduce((s, m) => s + m.purchases, 0);
  const totalOrders = monthlyPurchases.reduce((s, m) => s + m.orders, 0);

  const stats = [
    { label: "Total Purchases", value: `৳${totalPurchases.toLocaleString()}`, icon: DollarSign, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Purchase Orders", value: totalOrders, icon: ShoppingCart, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Avg. Per Order", value: `৳${Math.round(totalPurchases / totalOrders).toLocaleString()}`, icon: TrendingUp, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Suppliers", value: 8, icon: Truck, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  const maxPurchase = Math.max(...monthlyPurchases.map((m) => m.purchases));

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
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Monthly Purchase Trend</h3>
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
            {monthlyPurchases.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">৳{(m.purchases / 1000).toFixed(1)}k</span>
                <div
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md transition-all duration-200 group-hover:from-blue-400 group-hover:to-blue-300"
                  style={{ height: `${(m.purchases / maxPurchase) * 100}%` }}
                />
                <span className="text-[10px] font-medium text-slate-400">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Supplier Breakdown</h3>
            <Truck className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-4">
            {[
              { name: "Philips Bangladesh", amount: 85000, color: "bg-blue-500" },
              { name: "Transtec Ltd.", amount: 62000, color: "bg-emerald-500" },
              { name: "BRB Cables", amount: 45000, color: "bg-amber-500" },
              { name: "Siemens BD", amount: 38000, color: "bg-purple-500" },
              { name: "Bajaj Electronics", amount: 28000, color: "bg-rose-500" },
            ].map((s) => {
              const maxAmt = 85000;
              return (
                <div key={s.name} className="flex items-center gap-3">
                  <span className="text-xs text-slate-600 dark:text-slate-400 w-28 truncate">{s.name}</span>
                  <div className="flex-1 bg-slate-100 dark:bg-slate-700/60 rounded-full h-2 overflow-hidden">
                    <div className={`${s.color} h-full rounded-full transition-all`} style={{ width: `${(s.amount / maxAmt) * 100}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 w-16 text-right">৳{(s.amount / 1000).toFixed(0)}k</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Recent Purchase Orders</h3>
          <button className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">PO #</th>
                <th className="text-left py-3 px-4">Supplier</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-right py-3 px-4">Amount</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {recentPurchases.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4 font-mono font-semibold text-indigo-600 dark:text-indigo-400 text-xs">{p.po}</td>
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{p.supplier}</td>
                  <td className="py-3 px-4 text-xs text-slate-400">{p.date}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">৳{p.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      p.status === "Received"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                    }`}>
                      {p.status}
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
