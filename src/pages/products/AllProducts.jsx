import { useState } from "react";
import { Search, Plus, Filter, Edit, Trash2, Package, Grid, List } from "lucide-react";

const products = [
  { id: 1, name: "Premium LED Light 20W", sku: "LT-20W", category: "Lighting", brand: "Philips", price: 120, stock: 45, status: "Active" },
  { id: 2, name: "Smart Switch WiFi", sku: "SW-WIFI", category: "Electronics", brand: "Transtec", price: 450, stock: 12, status: "Active" },
  { id: 3, name: "Ceiling Fan 48\"", sku: "CF-48", category: "Lighting", brand: "Bajaj", price: 850, stock: 8, status: "Active" },
  { id: 4, name: "Cable 1.5mm PVC", sku: "CB-15PVC", category: "Cables", brand: "BRB", price: 35, stock: 200, status: "Active" },
  { id: 5, name: "MCB 32A Single Pole", sku: "MCB-32SP", category: "Electronics", brand: "Siemens", price: 180, stock: 0, status: "Inactive" },
  { id: 6, name: "Tube Light 36W", sku: "TL-36", category: "Lighting", brand: "Philips", price: 220, stock: 30, status: "Active" },
  { id: 7, name: "Door Lock Set", sku: "DL-100", category: "Hardware", brand: "ACE", price: 320, stock: 15, status: "Active" },
  { id: 8, name: "PVC Pipe 1\"", sku: "PP-1", category: "Plumbing", brand: "Dura", price: 65, stock: 0, status: "Inactive" },
];

export default function AllProducts() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState("table");
  const [category, setCategory] = useState("All");

  const filtered = products.filter((p) => {
    const m = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const c = category === "All" || p.category === category;
    return m && c;
  });

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative w-72">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300"
          >
            <option value="All">All Categories</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-0.5">
            <button onClick={() => setView("table")} className={`p-1.5 rounded-md transition-colors ${view === "table" ? "bg-white dark:bg-slate-600 shadow-sm" : ""}`}>
              <List className="w-4 h-4 text-slate-500" />
            </button>
            <button onClick={() => setView("grid")} className={`p-1.5 rounded-md transition-colors ${view === "grid" ? "bg-white dark:bg-slate-600 shadow-sm" : ""}`}>
              <Grid className="w-4 h-4 text-slate-500" />
            </button>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {view === "table" ? (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                  <th className="text-left py-3 px-4">Product</th>
                  <th className="text-left py-3 px-4">SKU</th>
                  <th className="text-left py-3 px-4">Category</th>
                  <th className="text-left py-3 px-4">Brand</th>
                  <th className="text-right py-3 px-4">Price</th>
                  <th className="text-right py-3 px-4">Stock</th>
                  <th className="text-center py-3 px-4">Status</th>
                  <th className="text-center py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center">
                          <Package className="w-4 h-4 text-indigo-500" />
                        </div>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-500">{p.sku}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{p.category}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{p.brand}</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-800 dark:text-slate-100">৳{p.price}</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`font-semibold ${p.stock === 0 ? "text-rose-500" : p.stock < 20 ? "text-amber-500" : "text-emerald-500"}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                        p.status === "Active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-slate-100 text-slate-500 dark:bg-slate-700"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${p.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}`} />
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="text-center py-10 text-sm text-slate-400">No products found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-500">
            Showing {filtered.length} of {products.length} products
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-md transition-shadow">
              <div className="w-full h-32 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 flex items-center justify-center mb-3">
                <Package className="w-10 h-10 text-indigo-400" />
              </div>
              <h4 className="font-medium text-slate-800 dark:text-slate-200 text-sm mb-1">{p.name}</h4>
              <p className="text-xs text-slate-400 mb-2">{p.sku} • {p.category}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-slate-800 dark:text-slate-100">৳{p.price}</span>
                <span className={`text-xs font-semibold ${p.stock === 0 ? "text-rose-500" : "text-emerald-500"}`}>
                  Stock: {p.stock}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  p.status === "Active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-slate-100 text-slate-500"
                }`}>{p.status}</span>
                <div className="ml-auto flex gap-1">
                  <button className="p-1 text-slate-400 hover:text-indigo-600"><Edit className="w-3.5 h-3.5" /></button>
                  <button className="p-1 text-slate-400 hover:text-rose-500"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
