import { useState } from "react";
import { Search, RotateCcw, AlertTriangle, CheckCircle, FileText, ArrowRight } from "lucide-react";

export default function Returns() {
  const [items] = useState([
    { id: 1, name: "Premium LED Light 20W", price: 120, qty: 1, reason: "Defective" },
  ]);
  const [method, setMethod] = useState("cash");
  const [type, setType] = useState("refund");

  const recentReturns = [
    { id: "RET-0021", invoice: "INV-2026-0012", customer: "Ariyan Ahmed", amount: 240, status: "Completed" },
    { id: "RET-0022", invoice: "INV-2026-0045", customer: "Walk-in Customer", amount: 150, status: "Pending" },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">Find Invoice</h3>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Enter invoice ID to return..."
              className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
            Search <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">Return Items</h3>
          {items.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-400">No items to return.</div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{item.name}</p>
                    <p className="text-xs text-slate-400">Qty: {item.qty} × ৳{item.price}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select className="bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1.5 text-xs">
                      <option>Defective</option>
                      <option>Wrong Item</option>
                      <option>Changed Mind</option>
                    </select>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 dark:bg-rose-950/30">
                      <AlertTriangle className="w-3 h-3" />
                      Damaged
                    </span>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100 w-16 text-right">৳{item.price * item.qty}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Return Summary</h3>
            <div className="grid grid-cols-2 gap-2 p-0.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs font-semibold">
              <button onClick={() => setType("refund")} className={`py-2 rounded-md transition-all ${type === "refund" ? "bg-white dark:bg-slate-600 text-indigo-600 dark:text-indigo-400 shadow-sm" : "text-slate-500"}`}>Refund</button>
              <button onClick={() => setType("exchange")} className={`py-2 rounded-md transition-all ${type === "exchange" ? "bg-white dark:bg-slate-600 text-indigo-600 dark:text-indigo-400 shadow-sm" : "text-slate-500"}`}>Exchange</button>
            </div>
            <div className="space-y-2 text-sm border-b border-slate-100 dark:border-slate-700 pb-3">
              <div className="flex justify-between text-slate-500"><span>Tax Refund</span><span className="font-semibold text-slate-700 dark:text-slate-200">৳10</span></div>
              <div className="flex justify-between text-base"><span className="font-bold">Total</span><span className="font-black text-rose-500">৳130</span></div>
            </div>
            {type === "refund" && (
              <div>
                <p className="text-xs font-semibold text-slate-400 mb-2">Refund Method</p>
                <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                  {["cash", "bank", "credit"].map((m) => (
                    <button
                      key={m}
                      onClick={() => setMethod(m)}
                      className={`py-2 rounded-lg border transition-all capitalize ${
                        method === m
                          ? "border-rose-500 bg-rose-50/40 dark:bg-rose-950/20 text-rose-600"
                          : "border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/30 text-slate-500"
                      }`}
                    >
                      {m === "credit" ? "Credit" : m}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button className="w-full mt-4 bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all text-sm">
            <RotateCcw className="w-4 h-4" />
            Process Return
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700/60">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Recent Returns</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <th className="text-left py-3 px-4">Return ID</th>
                <th className="text-left py-3 px-4">Invoice</th>
                <th className="text-left py-3 px-4">Customer</th>
                <th className="text-right py-3 px-4">Amount</th>
                <th className="text-center py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {recentReturns.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-rose-500 text-xs">{r.id}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500 flex items-center gap-1"><FileText className="w-3.5 h-3.5" />{r.invoice}</td>
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{r.customer}</td>
                  <td className="py-3 px-4 text-right font-bold">৳{r.amount}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      r.status === "Completed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-amber-50 text-amber-700 dark:bg-amber-950/30"
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${r.status === "Completed" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      {r.status}
                    </span>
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
