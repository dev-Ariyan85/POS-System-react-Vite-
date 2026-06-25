import { useState } from "react";
import { Search, Plus, AlertTriangle, CheckCircle, Clock, FileText } from "lucide-react";

const adjustments = [
  { id: "ADJ-001", product: "Premium LED Light 20W", sku: "LT-20W", type: "Addition", qty: 20, reason: "Found in storage", date: "24 Jun 2026", status: "Completed" },
  { id: "ADJ-002", product: "MCB 32A Single Pole", sku: "MCB-32SP", type: "Removal", qty: 5, reason: "Damaged during handling", date: "23 Jun 2026", status: "Completed" },
  { id: "ADJ-003", product: "Smart Switch WiFi", sku: "SW-WIFI", type: "Removal", qty: 2, reason: "Customer return defective", date: "22 Jun 2026", status: "Pending" },
  { id: "ADJ-004", product: "Cable 1.5mm PVC", sku: "CB-15PVC", type: "Addition", qty: 100, reason: "Stock count correction", date: "21 Jun 2026", status: "Completed" },
];

const products = [
  { name: "Premium LED Light 20W", sku: "LT-20W" },
  { name: "Smart Switch WiFi", sku: "SW-WIFI" },
  { name: "Ceiling Fan 48\"", sku: "CF-48" },
  { name: "Cable 1.5mm PVC", sku: "CB-15PVC" },
  { name: "MCB 32A Single Pole", sku: "MCB-32SP" },
];

export default function StockAdjustments() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ product: "", type: "Addition", qty: "", reason: "" });

  const filtered = adjustments.filter((a) =>
    a.product.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowForm(false);
    setForm({ product: "", type: "Addition", qty: "", reason: "" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search adjustments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          New Adjustment
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Product</label>
              <select
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
                required
              >
                <option value="">Select product</option>
                {products.map((p) => <option key={p.sku}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
              >
                <option value="Addition">Addition</option>
                <option value="Removal">Removal</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Quantity</label>
              <input
                type="number"
                value={form.qty}
                onChange={(e) => setForm({ ...form, qty: e.target.value })}
                placeholder="0"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
                required
                min="1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Reason</label>
              <input
                type="text"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="e.g. Damaged, Lost"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
                required
              />
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
              Save Adjustment
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-600 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">ID</th>
                <th className="text-left py-3 px-4">Product</th>
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-right py-3 px-4">Qty</th>
                <th className="text-left py-3 px-4">Reason</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-center py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {filtered.map((adj) => (
                <tr key={adj.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4 font-mono font-semibold text-indigo-600 dark:text-indigo-400 text-xs">{adj.id}</td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{adj.product}</span>
                    <span className="text-xs text-slate-400 ml-2 font-mono">{adj.sku}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      adj.type === "Addition" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-rose-50 text-rose-700 dark:bg-rose-950/30"
                    }`}>
                      {adj.type === "Addition" ? <Plus className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      {adj.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">{adj.qty}</td>
                  <td className="py-3 px-4 text-slate-500 text-xs">{adj.reason}</td>
                  <td className="py-3 px-4 text-slate-400 text-xs">{adj.date}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      adj.status === "Completed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-amber-50 text-amber-700 dark:bg-amber-950/30"
                    }`}>
                      {adj.status === "Completed" ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {adj.status}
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
