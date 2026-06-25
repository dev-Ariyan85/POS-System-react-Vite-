import { useState } from "react";
import { Search, Plus, Phone, Mail, MapPin, Edit, Trash2, Building2, Package } from "lucide-react";

const suppliers = [
  { id: 1, name: "Transtec Electronics", contact: "Md. Rahman", phone: "+880-1712345678", email: "rahman@transtec.com", address: "42 Gulshan Ave, Dhaka", products: 45, status: "Active" },
  { id: 2, name: "Philips Bangladesh", contact: "John Smith", phone: "+880-1812345678", email: "john@philips-bd.com", address: "15 Banani, Dhaka", products: 32, status: "Active" },
  { id: 3, name: "BRB Cable Ltd", contact: "Sadia Islam", phone: "+880-1912345678", email: "sadia@brbcable.com", address: "28 Kawran Bazar, Dhaka", products: 18, status: "Active" },
  { id: 4, name: "Bajaj Electricals", contact: "Rajesh Kumar", phone: "+880-1512345678", email: "rajesh@bajaj.com", address: "7 Motijheel, Dhaka", products: 24, status: "Active" },
  { id: 5, name: "Siemens BD", contact: "Michael Chen", phone: "+880-1612345678", email: "michael@siemens-bd.com", address: "55 Tejgaon, Dhaka", products: 15, status: "Inactive" },
  { id: 6, name: "ACE Hardware", contact: "Asif Ahmed", phone: "+880-1312345678", email: "asif@ace-bd.com", address: "12 Mirpur Rd, Dhaka", products: 8, status: "Active" },
];

export default function Suppliers() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", contact: "", phone: "", email: "", address: "" });

  const filtered = suppliers.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) || s.contact.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowForm(false);
    setEditing(null);
    setForm({ name: "", contact: "", phone: "", email: "", address: "" });
  };

  const startEdit = (s) => {
    setForm({ name: s.name, contact: s.contact, phone: s.phone, email: s.email, address: s.address });
    setEditing(s);
    setShowForm(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search suppliers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); setForm({ name: "", contact: "", phone: "", email: "", address: "" }); }}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Supplier
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Company Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Company name"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Contact Person</label>
              <input
                type="text"
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="Full name"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+880-1XXXXXXXXX"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@company.com"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Address</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Full address"
                className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
              {editing ? "Update Supplier" : "Save Supplier"}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-600 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((s) => (
          <div key={s.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/30 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-sky-500" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-slate-200">{s.name}</h4>
                  <p className="text-xs text-slate-400">{s.contact}</p>
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => startEdit(s)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {s.phone}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {s.email}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {s.address}
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <Package className="w-3.5 h-3.5" />
                {s.products} products
              </span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                s.status === "Active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-slate-100 text-slate-500 dark:bg-slate-700"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${s.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}`} />
                {s.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
