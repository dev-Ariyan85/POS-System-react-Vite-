import { useState } from "react";
import { Plus, Edit, Trash2, Search, Building2 } from "lucide-react";

const initialBrands = [
  { id: 1, name: "Philips", origin: "Netherlands", products: 24, status: "Active" },
  { id: 2, name: "Transtec", origin: "Bangladesh", products: 18, status: "Active" },
  { id: 3, name: "Bajaj", origin: "India", products: 12, status: "Active" },
  { id: 4, name: "BRB", origin: "Bangladesh", products: 8, status: "Active" },
  { id: 5, name: "Siemens", origin: "Germany", products: 15, status: "Active" },
  { id: 6, name: "ACE", origin: "Bangladesh", products: 6, status: "Inactive" },
  { id: 7, name: "Dura", origin: "China", products: 10, status: "Active" },
];

export default function Brands() {
  const [brands, setBrands] = useState(initialBrands);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", origin: "" });

  const filtered = brands.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      setBrands(brands.map((b) => b.id === editing.id ? { ...b, name: form.name, origin: form.origin } : b));
    } else {
      setBrands([...brands, { id: Date.now(), name: form.name, origin: form.origin, products: 0, status: "Active" }]);
    }
    setForm({ name: "", origin: "" });
    setEditing(null);
    setShowForm(false);
  };

  const startEdit = (brand) => {
    setForm({ name: brand.name, origin: brand.origin });
    setEditing(brand);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this brand?")) {
      setBrands(brands.filter((b) => b.id !== id));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ name: "", origin: "" }); }}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Brand
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label className="block text-xs font-medium text-slate-400 mb-1">Brand Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter brand name"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                autoFocus
              />
            </div>
            <div className="w-48">
              <label className="block text-xs font-medium text-slate-400 mb-1">Origin</label>
              <input
                type="text"
                value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                placeholder="Country"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
                {editing ? "Update" : "Save"}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-600 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all">
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
              <th className="text-left py-3 px-4">Brand</th>
              <th className="text-left py-3 px-4">Origin</th>
              <th className="text-right py-3 px-4">Products</th>
              <th className="text-center py-3 px-4">Status</th>
              <th className="text-center py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
            {filtered.map((brand) => (
              <tr key={brand.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors group">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/30 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-sky-500" />
                    </div>
                    <span className="font-medium text-slate-800 dark:text-slate-200">{brand.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{brand.origin}</td>
                <td className="py-3 px-4 text-right font-semibold text-slate-700 dark:text-slate-300">{brand.products}</td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                    brand.status === "Active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-slate-100 text-slate-500 dark:bg-slate-700"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${brand.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}`} />
                    {brand.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => startEdit(brand)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(brand.id)} className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
