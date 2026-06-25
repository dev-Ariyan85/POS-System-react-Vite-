import { useState } from "react";
import { FileText, Hash, Type, Image, Save, ToggleLeft, ToggleRight } from "lucide-react";

export default function InvoiceSetup() {
  const [form, setForm] = useState({
    prefix: "INV",
    nextNumber: "008",
    footer: "Thank you for your business!",
    showLogo: true,
    showTax: true,
    showDiscount: true,
    template: "standard",
  });

  const handleChange = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-500" />
          Invoice Numbering
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5"><Hash className="w-3 h-3" /> Prefix</label>
            <input type="text" value={form.prefix} onChange={(e) => handleChange("prefix", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Next Invoice Number</label>
            <input type="text" value={form.nextNumber} onChange={(e) => handleChange("nextNumber", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Preview</label>
            <div className="px-3 py-2 bg-slate-100 dark:bg-slate-700/40 rounded-lg text-sm font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              {form.prefix}-2026-{form.nextNumber}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
          <Type className="w-4 h-4 text-indigo-500" />
          Invoice Content
        </h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 flex items-center gap-1.5"><Image className="w-3 h-3" /> Invoice Logo</label>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700">
                <Image className="w-5 h-5 text-indigo-400" />
              </div>
              <button className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60">Upload</button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Footer Text</label>
            <textarea rows={2} value={form.footer} onChange={(e) => handleChange("footer", e.target.value)} className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-5">Display Options</h3>
        <div className="space-y-3">
          {[
            { key: "showLogo", label: "Show Logo on Invoice" },
            { key: "showTax", label: "Show Tax Details" },
            { key: "showDiscount", label: "Show Discount Amount" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/30">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
              <button onClick={() => handleChange(item.key, !form[item.key])}>
                {form[item.key] ? <ToggleRight className="w-7 h-7 text-indigo-500" /> : <ToggleLeft className="w-7 h-7 text-slate-300 dark:text-slate-600" />}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
          <Save className="w-4 h-4" />
          Save Settings
        </button>
      </div>
    </div>
  );
}
