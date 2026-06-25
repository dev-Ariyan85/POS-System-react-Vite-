import { useState } from "react";
import { DollarSign, Plus, Save, Star, Edit, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

const currencies = [
  { id: 1, code: "BDT", name: "Bangladeshi Taka", symbol: "৳", rate: 1, status: true, isDefault: true },
  { id: 2, code: "USD", name: "US Dollar", symbol: "$", rate: 120.5, status: true, isDefault: false },
  { id: 3, code: "INR", name: "Indian Rupee", symbol: "₹", rate: 1.44, status: true, isDefault: false },
  { id: 4, code: "EUR", name: "Euro", symbol: "€", rate: 130.75, status: false, isDefault: false },
  { id: 5, code: "GBP", name: "British Pound", symbol: "£", rate: 152.3, status: false, isDefault: false },
];

export default function Currency() {
  const [page, setPage] = useState(1);
  const perPage = 4;
  const totalPages = Math.ceil(currencies.length / perPage);
  const paginated = currencies.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-xs font-medium text-slate-400">Default Currency</p>
          <p className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-1">BDT (৳)</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-xs font-medium text-slate-400">Active Currencies</p>
          <p className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-1">{currencies.filter((c) => c.status).length}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-xs font-medium text-slate-400">Total Currencies</p>
          <p className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-1">{currencies.length}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-indigo-500" />
            Currency List
          </h3>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-all">
            <Plus className="w-3.5 h-3.5" />
            Add Currency
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Currency</th>
                <th className="text-left py-3 px-4">Code</th>
                <th className="text-left py-3 px-4">Symbol</th>
                <th className="text-right py-3 px-4">Exchange Rate</th>
                <th className="text-center py-3 px-4">Default</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{c.name}</td>
                  <td className="py-3 px-4 font-mono font-semibold text-slate-600 dark:text-slate-400">{c.code}</td>
                  <td className="py-3 px-4 text-lg font-bold text-slate-700 dark:text-slate-300">{c.symbol}</td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-700 dark:text-slate-300">
                    {c.rate === 1 ? "—" : c.rate.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {c.isDefault ? <Star className="w-4 h-4 text-amber-500 mx-auto" /> : <span className="text-slate-300 dark:text-slate-600">—</span>}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      c.status ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-slate-100 text-slate-500"
                    }`}>
                      {c.status ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg"><Edit className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, currencies.length)} of {currencies.length}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${p === page ? "bg-indigo-600 text-white border-indigo-600" : "border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"}`}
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

      <div className="flex justify-end">
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>
    </div>
  );
}
