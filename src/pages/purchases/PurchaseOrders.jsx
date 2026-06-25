import { useState } from "react";
import { Search, Plus, Eye, Download, Truck, CheckCircle, Clock, XCircle, FileText } from "lucide-react";

const orders = [
  { id: "PO-2026-001", supplier: "Transtec Electronics", items: 5, total: 18500, date: "25 Jun 2026", delivery: "02 Jul 2026", status: "Pending" },
  { id: "PO-2026-002", supplier: "Philips Bangladesh", items: 3, total: 9200, date: "24 Jun 2026", delivery: "30 Jun 2026", status: "Approved" },
  { id: "PO-2026-003", supplier: "BRB Cable Ltd", items: 8, total: 4500, date: "22 Jun 2026", delivery: "28 Jun 2026", status: "Delivered" },
  { id: "PO-2026-004", supplier: "Bajaj Electricals", items: 2, total: 12000, date: "20 Jun 2026", delivery: "27 Jun 2026", status: "Cancelled" },
  { id: "PO-2026-005", supplier: "Siemens BD", items: 6, total: 28000, date: "18 Jun 2026", delivery: "26 Jun 2026", status: "Delivered" },
];

export default function PurchaseOrders() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = orders.filter((o) => {
    const m = o.id.toLowerCase().includes(search.toLowerCase()) || o.supplier.toLowerCase().includes(search.toLowerCase());
    const f = filter === "All" || o.status === filter;
    return m && f;
  });

  const statusBadge = (s) => {
    switch (s) {
      case "Delivered": return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30";
      case "Approved": return "bg-blue-50 text-blue-700 dark:bg-blue-950/30";
      case "Pending": return "bg-amber-50 text-amber-700 dark:bg-amber-950/30";
      case "Cancelled": return "bg-rose-50 text-rose-700 dark:bg-rose-950/30";
      default: return "bg-slate-100 text-slate-600";
    }
  };

  const statusIcon = (s) => {
    switch (s) {
      case "Delivered": return CheckCircle;
      case "Approved": return Truck;
      case "Pending": return Clock;
      case "Cancelled": return XCircle;
      default: return Clock;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative w-72">
            <input
              type="text"
              placeholder="Search PO or supplier..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
          <Plus className="w-4 h-4" />
          New Purchase Order
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">PO Number</th>
                <th className="text-left py-3 px-4">Supplier</th>
                <th className="text-right py-3 px-4">Items</th>
                <th className="text-right py-3 px-4">Total</th>
                <th className="text-left py-3 px-4">Order Date</th>
                <th className="text-left py-3 px-4">Delivery</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {filtered.map((po) => {
                const Icon = statusIcon(po.status);
                return (
                  <tr key={po.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-indigo-600 dark:text-indigo-400 text-xs">
                        <FileText className="w-3.5 h-3.5" />
                        {po.id}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{po.supplier}</td>
                    <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{po.items}</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">৳{po.total.toLocaleString()}</td>
                    <td className="py-3 px-4 text-xs text-slate-400">{po.date}</td>
                    <td className="py-3 px-4 text-xs text-slate-400">{po.delivery}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusBadge(po.status)}`}>
                        <Icon className="w-3 h-3" />
                        {po.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-lg">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-500">
          Showing {filtered.length} of {orders.length} purchase orders
        </div>
      </div>
    </div>
  );
}
