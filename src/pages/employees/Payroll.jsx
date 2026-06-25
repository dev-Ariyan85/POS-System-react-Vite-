import { useState } from "react";
import { Search, DollarSign, Banknote, CheckCircle2, Clock, ChevronLeft, ChevronRight, Eye, Download, FileText } from "lucide-react";

const payrolls = [
  { id: 1, name: "Rafiq Hasan", role: "Store Manager", basic: 45000, allowances: 5000, deductions: 3000, netPay: 47000, status: "Paid", month: "Jun 2026", avatar: "RH" },
  { id: 2, name: "Shamima Akter", role: "Sales Associate", basic: 25000, allowances: 2000, deductions: 1500, netPay: 25500, status: "Paid", month: "Jun 2026", avatar: "SA" },
  { id: 3, name: "Kabir Hossain", role: "Cashier", basic: 22000, allowances: 1500, deductions: 1200, netPay: 22300, status: "Pending", month: "Jun 2026", avatar: "KH" },
  { id: 4, name: "Nasrin Sultana", role: "Inventory Clerk", basic: 20000, allowances: 1500, deductions: 1000, netPay: 20500, status: "Paid", month: "Jun 2026", avatar: "NS" },
  { id: 5, name: "Jahidul Islam", role: "Delivery Driver", basic: 18000, allowances: 1000, deductions: 800, netPay: 18200, status: "Pending", month: "Jun 2026", avatar: "JI" },
  { id: 6, name: "Moniara Begum", role: "Customer Support", basic: 20000, allowances: 2000, deductions: 1000, netPay: 21000, status: "Paid", month: "Jun 2026", avatar: "MB" },
  { id: 7, name: "Sabbir Ahmed", role: "Security Guard", basic: 15000, allowances: 1000, deductions: 500, netPay: 15500, status: "Paid", month: "Jun 2026", avatar: "SB" },
  { id: 8, name: "Fahim Karim", role: "Sales Associate", basic: 25000, allowances: 2000, deductions: 1500, netPay: 25500, status: "Pending", month: "Jun 2026", avatar: "FK" },
];

export default function Payroll() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const totalBasic = payrolls.reduce((s, p) => s + p.basic, 0);
  const totalAllowances = payrolls.reduce((s, p) => s + p.allowances, 0);
  const totalDeductions = payrolls.reduce((s, p) => s + p.deductions, 0);
  const totalNetPay = payrolls.reduce((s, p) => s + p.netPay, 0);

  const stats = [
    { label: "Total Payroll", value: `৳${totalNetPay.toLocaleString()}`, icon: DollarSign, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Paid", value: `৳${payrolls.filter((p) => p.status === "Paid").reduce((s, p) => s + p.netPay, 0).toLocaleString()}`, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Pending", value: `৳${payrolls.filter((p) => p.status === "Pending").reduce((s, p) => s + p.netPay, 0).toLocaleString()}`, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Employees", value: payrolls.length, icon: Banknote, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  const filtered = payrolls.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "All" || p.status === status;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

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

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            className="bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300 focus:outline-none"
          >
            <option value="All">All Status</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
          <span className="text-xs bg-slate-100 dark:bg-slate-700/60 px-3 py-2 rounded-lg font-medium text-slate-500 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            Jun 2026
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Employee</th>
                <th className="text-right py-3 px-4">Basic</th>
                <th className="text-right py-3 px-4">Allowances</th>
                <th className="text-right py-3 px-4">Deductions</th>
                <th className="text-right py-3 px-4">Net Pay</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                        {p.avatar}
                      </div>
                      <div>
                        <span className="font-medium text-slate-800 dark:text-slate-200 block">{p.name}</span>
                        <span className="text-xs text-slate-400">{p.role}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-700 dark:text-slate-300">৳{p.basic.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-semibold text-emerald-600">৳{p.allowances.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-semibold text-rose-500">৳{p.deductions.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">৳{p.netPay.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      p.status === "Paid"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${p.status === "Paid" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-sm text-slate-400">No payroll records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}</span>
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
