import { useState } from "react";
import { Search, Filter, AlertTriangle, Package, Warehouse, TrendingUp, TrendingDown } from "lucide-react";

const stockItems = [
  { id: 1, name: "Premium LED Light 20W", sku: "LT-20W", category: "Lighting", warehouse: "Main Warehouse", stock: 45, minStock: 10, price: 120 },
  { id: 2, name: "Smart Switch WiFi", sku: "SW-WIFI", category: "Electronics", warehouse: "Main Warehouse", stock: 12, minStock: 15, price: 450 },
  { id: 3, name: "Ceiling Fan 48\"", sku: "CF-48", category: "Lighting", warehouse: "Dhaka Hub", stock: 8, minStock: 5, price: 850 },
  { id: 4, name: "Cable 1.5mm PVC", sku: "CB-15PVC", category: "Cables", warehouse: "Main Warehouse", stock: 200, minStock: 50, price: 35 },
  { id: 5, name: "MCB 32A Single Pole", sku: "MCB-32SP", category: "Electronics", warehouse: "Dhaka Hub", stock: 0, minStock: 10, price: 180 },
  { id: 6, name: "Tube Light 36W", sku: "TL-36", category: "Lighting", warehouse: "Main Warehouse", stock: 30, minStock: 10, price: 220 },
  { id: 7, name: "Door Lock Set", sku: "DL-100", category: "Hardware", warehouse: "Dhaka Hub", stock: 15, minStock: 5, price: 320 },
  { id: 8, name: "PVC Pipe 1\"", sku: "PP-1", category: "Plumbing", warehouse: "Main Warehouse", stock: 0, minStock: 20, price: 65 },
  { id: 9, name: "LED Bulb 10W", sku: "LB-10W", category: "Lighting", warehouse: "Main Warehouse", stock: 80, minStock: 20, price: 55 },
  { id: 10, name: "Router WiFi", sku: "RT-WF", category: "Electronics", warehouse: "Dhaka Hub", stock: 5, minStock: 8, price: 1200 },
];

export default function StockList() {
  const [search, setSearch] = useState("");
  const [warehouse, setWarehouse] = useState("All");

  const filtered = stockItems.filter((i) => {
    const m = i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase());
    const w = warehouse === "All" || i.warehouse === warehouse;
    return m && w;
  });

  const warehouses = [...new Set(stockItems.map((i) => i.warehouse))];
  const totalStock = stockItems.reduce((s, i) => s + i.stock, 0);
  const totalValue = stockItems.reduce((s, i) => s + i.stock * i.price, 0);
  const lowStock = stockItems.filter((i) => i.stock > 0 && i.stock <= i.minStock).length;
  const outOfStock = stockItems.filter((i) => i.stock === 0).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-slate-400">Total Items</span>
            <Package className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{stockItems.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-slate-400">Total Stock</span>
            <Warehouse className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{totalStock}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-slate-400">Low Stock</span>
            <TrendingDown className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-xl font-bold text-amber-500">{lowStock}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-slate-400">Out of Stock</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-xl font-bold text-rose-500">{outOfStock}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search stock..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <select
          value={warehouse}
          onChange={(e) => setWarehouse(e.target.value)}
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300"
        >
          <option value="All">All Warehouses</option>
          {warehouses.map((w) => <option key={w}>{w}</option>)}
        </select>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Product</th>
                <th className="text-left py-3 px-4">SKU</th>
                <th className="text-left py-3 px-4">Warehouse</th>
                <th className="text-right py-3 px-4">Stock</th>
                <th className="text-right py-3 px-4">Min Stock</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-right py-3 px-4">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {filtered.map((item) => {
                const status = item.stock === 0 ? "Out of Stock" : item.stock <= item.minStock ? "Low Stock" : "In Stock";
                const statusColor = item.stock === 0 ? "bg-rose-50 text-rose-700 dark:bg-rose-950/30" : item.stock <= item.minStock ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30";
                return (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center">
                          <Package className="w-4 h-4 text-indigo-500" />
                        </div>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{item.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-500">{item.sku}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{item.warehouse}</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`font-bold ${item.stock === 0 ? "text-rose-500" : item.stock <= item.minStock ? "text-amber-600" : "text-slate-800 dark:text-slate-100"}`}>
                        {item.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-500">{item.minStock}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${statusColor}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${item.stock === 0 ? "bg-rose-500" : item.stock <= item.minStock ? "bg-amber-500" : "bg-emerald-500"}`} />
                        {status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-800 dark:text-slate-100">৳{(item.stock * item.price).toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filtered.length} of {stockItems.length} items</span>
          <span>Total Stock Value: <span className="font-bold text-slate-700 dark:text-slate-300">৳{totalValue.toLocaleString()}</span></span>
        </div>
      </div>
    </div>
  );
}
