import { useState } from "react";
import { Search, Download, Printer, Plus, Barcode } from "lucide-react";

const products = [
  { id: 1, name: "Premium LED Light 20W", sku: "LT-20W", price: 120, barcode: "884962135790" },
  { id: 2, name: "Smart Switch WiFi", sku: "SW-WIFI", price: 450, barcode: "771924680135" },
  { id: 3, name: "Ceiling Fan 48\"", sku: "CF-48", price: 850, barcode: "663158247902" },
  { id: 4, name: "Cable 1.5mm PVC", sku: "CB-15PVC", price: 35, barcode: "559873461028" },
  { id: 5, name: "MCB 32A Single Pole", sku: "MCB-32SP", price: 180, barcode: "447321896540" },
  { id: 6, name: "Tube Light 36W", sku: "TL-36", price: 220, barcode: "335690124787" },
];

export default function Barcodes() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (id) => {
    setSelected((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const selectAll = () => {
    if (selected.length === filtered.length) {
      setSelected([]);
    } else {
      setSelected(filtered.map((p) => p.id));
    }
  };

  const renderBarcode = (code) => {
    const bars = [];
    const len = code.length;
    for (let i = 0; i < len; i++) {
      const digit = parseInt(code[i]);
      const width = digit % 2 === 0 ? 2 : 1;
      bars.push(
        <div key={i} className="bg-slate-800 dark:bg-slate-200" style={{ width: `${width + 1}px`, height: `${30 + (digit % 3) * 5}px` }} />
      );
    }
    return <div className="flex items-end gap-[1px]">{bars}</div>;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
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
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all">
            <Printer className="w-4 h-4" />
            Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="py-3 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={selected.length === filtered.length && filtered.length > 0}
                    onChange={selectAll}
                    className="rounded border-slate-300 dark:border-slate-600"
                  />
                </th>
                <th className="text-left py-3 px-4">Product</th>
                <th className="text-left py-3 px-4">SKU</th>
                <th className="text-left py-3 px-4">Price</th>
                <th className="text-left py-3 px-4">Barcode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {filtered.map((p) => (
                <tr key={p.id} className={`hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors ${selected.includes(p.id) ? "bg-indigo-50/30 dark:bg-indigo-950/10" : ""}`}>
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(p.id)}
                      onChange={() => toggleSelect(p.id)}
                      className="rounded border-slate-300 dark:border-slate-600"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{p.sku}</td>
                  <td className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">৳{p.price}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-col gap-1">
                      {renderBarcode(p.barcode)}
                      <span className="font-mono text-[10px] text-slate-400 tracking-widest">{p.barcode}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg px-5 py-3 flex items-center gap-4 z-50">
          <span className="text-sm text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-indigo-600">{selected.length}</span> selected
          </span>
          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700" />
          <button className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors">
            <Printer className="w-4 h-4" />
            Print Barcodes
          </button>
          <button className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors">
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
}
