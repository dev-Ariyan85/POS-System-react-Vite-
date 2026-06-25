import { useState } from "react";
import { Package, AlertTriangle, CheckCircle2, Layers, Search, ChevronLeft, ChevronRight, Eye, ArrowUpDown } from "lucide-react";

const products = [
  { id: 1, name: "Premium LED Light 20W", sku: "LT-20W", category: "Lighting", stock: 45, minStock: 10, value: 5400 },
  { id: 2, name: "Smart Switch WiFi", sku: "SW-WIFI", category: "Electronics", stock: 12, minStock: 15, value: 5400 },
  { id: 3, name: "Ceiling Fan 48\"", sku: "CF-48", category: "Lighting", stock: 8, minStock: 10, value: 6800 },
  { id: 4, name: "Cable 1.5mm PVC", sku: "CB-15PVC", category: "Cables", stock: 200, minStock: 50, value: 7000 },
  { id: 5, name: "MCB 32A Single Pole", sku: "MCB-32SP", category: "Electronics", stock: 0, minStock: 20, value: 0 },
  { id: 6, name: "Tube Light 36W", sku: "TL-36", category: "Lighting", stock: 30, minStock: 15, value: 6600 },
  { id: 7, name: "Door Lock Set", sku: "DL-100", category: "Hardware", stock: 15, minStock: 10, value: 4800 },
  { id: 8, name: "PVC Pipe 1\"", sku: "PP-1", category: "Plumbing", stock: 0, minStock: 30, value: 0 },
];

export default function InventoryReport() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const totalValue = products.reduce((s, p) => s + p.value, 0);
  const lowStock = products.filter((p) => p.stock <= p.minStock && p.stock > 0);
  const outOfStock = products.filter((p) => p.stock === 0);

  const stats = [
    { label: "Total Products", value: products.length, icon: Package, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Total Stock Value", value: `৳${totalValue.toLocaleString()}`, icon: Layers, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Low Stock Items", value: lowStock.length, icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Out of Stock", value: outOfStock.length, icon: CheckCircle2, color: "text-rose-500", bg: "bg-rose-500/10" },
  ];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-4">Stock Health</h3>
          <div className="space-y-4">
            {[
              { label: "In Stock", count: products.filter((p) => p.stock > p.minStock).length, color: "bg-emerald-500", total: products.length },
              { label: "Low Stock", count: lowStock.length, color: "bg-amber-500", total: products.length },
              { label: "Out of Stock", count: outOfStock.length, color: "bg-rose-500", total: products.length },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-600 dark:text-slate-400">{item.label}</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{item.count}</span>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700/60 rounded-full h-2.5 overflow-hidden">
                  <div className={`${item.color} h-full rounded-full transition-all`} style={{ width: `${(item.count / item.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-4">Category Breakdown</h3>
          <div className="space-y-4">
            {[...new Set(products.map((p) => p.category))].map((cat) => {
              const catProducts = products.filter((p) => p.category === cat);
              const catValue = catProducts.reduce((s, p) => s + p.value, 0);
              const maxVal = 15000;
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-600 dark:text-slate-400">{cat}</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{catProducts.length} items • ৳{catValue.toLocaleString()}</span>
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-700/60 rounded-full h-2 overflow-hidden">
                    <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${Math.min((catValue / maxVal) * 100, 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div className="relative w-64">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ArrowUpDown className="w-3.5 h-3.5" />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-transparent border-none p-0 text-xs focus:outline-none text-slate-600 dark:text-slate-300">
              <option value="name">Name</option>
              <option value="stock">Stock</option>
              <option value="value">Value</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Product</th>
                <th className="text-left py-3 px-4">SKU</th>
                <th className="text-left py-3 px-4">Category</th>
                <th className="text-right py-3 px-4">Stock</th>
                <th className="text-right py-3 px-4">Stock Value</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{p.sku}</td>
                  <td className="py-3 px-4 text-xs text-slate-500">{p.category}</td>
                  <td className={`py-3 px-4 text-right font-bold ${
                    p.stock === 0 ? "text-rose-500" : p.stock <= p.minStock ? "text-amber-500" : "text-emerald-500"
                  }`}>{p.stock}</td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-700 dark:text-slate-300">৳{p.value.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      p.stock === 0
                        ? "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400"
                        : p.stock <= p.minStock
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                    }`}>
                      {p.stock === 0 ? "Out" : p.stock <= p.minStock ? "Low" : "OK"}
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
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing 1-{Math.min(perPage, filtered.length)} of {filtered.length}</span>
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
