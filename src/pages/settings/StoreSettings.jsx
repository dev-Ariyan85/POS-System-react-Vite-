import { useState } from "react";
import { Store, MapPin, Phone, Mail, Clock, Save, Image } from "lucide-react";

export default function StoreSettings() {
  const [form, setForm] = useState({
    name: "ElectroMart",
    address: "123, Gulshan Avenue, Dhaka - 1212",
    phone: "+880 1711-000000",
    email: "info@electromart.com",
    website: "www.electromart.com",
    openTime: "08:00",
    closeTime: "22:00",
    closeDay: "Friday",
  });

  const handleChange = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
          <Store className="w-4 h-4 text-indigo-500" />
          Store Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Store Logo</label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700">
                <Store className="w-6 h-6 text-indigo-400" />
              </div>
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60">
                <Image className="w-3.5 h-3.5" />
                Upload Logo
              </button>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Store Name</label>
            <input type="text" value={form.name} onChange={(e) => handleChange("name", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Address</label>
            <textarea rows={2} value={form.address} onChange={(e) => handleChange("address", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5"><Phone className="w-3 h-3" /> Phone</label>
            <input type="text" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5"><Mail className="w-3 h-3" /> Email</label>
            <input type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Website</label>
            <input type="text" value={form.website} onChange={(e) => handleChange("website", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-500" />
          Business Hours
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Opening Time</label>
            <input type="time" value={form.openTime} onChange={(e) => handleChange("openTime", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Closing Time</label>
            <input type="time" value={form.closeTime} onChange={(e) => handleChange("closeTime", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Weekly Close Day</label>
            <select value={form.closeDay} onChange={(e) => handleChange("closeDay", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300 focus:outline-none">
              {["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50">Cancel</button>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>
    </div>
  );
}
