import { useState } from "react";
import { Plus, Edit, Trash2, Folder, Search } from "lucide-react";

const initialCategories = [
  { id: 1, name: "Lighting", slug: "lighting", products: 45, color: "bg-amber-500" },
  { id: 2, name: "Electronics", slug: "electronics", products: 32, color: "bg-blue-500" },
  { id: 3, name: "Cables", slug: "cables", products: 28, color: "bg-green-500" },
  { id: 4, name: "Hardware", slug: "hardware", products: 18, color: "bg-purple-500" },
  { id: 5, name: "Plumbing", slug: "plumbing", products: 15, color: "bg-cyan-500" },
  { id: 6, name: "Tools", slug: "tools", products: 22, color: "bg-rose-500" },
];

export default function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", color: "bg-indigo-500" });

  const colors = ["bg-red-500", "bg-blue-500", "bg-green-500", "bg-amber-500", "bg-purple-500", "bg-cyan-500", "bg-rose-500", "bg-indigo-500", "bg-teal-500", "bg-orange-500"];

  const filtered = categories.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      setCategories(categories.map((c) => c.id === editing.id ? { ...c, name: form.name, color: form.color } : c));
    } else {
      setCategories([...categories, { id: Date.now(), name: form.name, slug: form.name.toLowerCase().replace(/\s+/g, "-"), products: 0, color: form.color }]);
    }
    setForm({ name: "", color: "bg-indigo-500" });
    setEditing(null);
    setShowForm(false);
  };

  const startEdit = (cat) => {
    setForm({ name: cat.name, color: cat.color });
    setEditing(cat);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this category?")) {
      setCategories(categories.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ name: "", color: "bg-indigo-500" }); }}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label className="block text-xs font-medium text-slate-400 mb-1">Category Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter category name"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Color</label>
              <div className="flex gap-1">
                {colors.map((c) => (
                  <button key={c} type="button" onClick={() => setForm({ ...form, color: c })} className={`w-6 h-6 rounded-full ${c} ${form.color === c ? "ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-slate-800" : ""}`} />
                ))}
              </div>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cat) => (
          <div key={cat.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${cat.color} flex items-center justify-center`}>
                  <Folder className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-slate-200">{cat.name}</h4>
                  <p className="text-xs text-slate-400">{cat.products} products</p>
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => startEdit(cat)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
              <span className="font-mono">/{cat.slug}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
