import { useState } from "react";
import { Percent, Plus, Save, ToggleLeft, ToggleRight, Edit, Trash2 } from "lucide-react";

const defaultRates = [
  { id: 1, name: "Standard VAT", rate: 15, type: "VAT", status: true },
  { id: 2, name: "Reduced VAT", rate: 5, type: "VAT", status: true },
  { id: 3, name: "Zero Rated", rate: 0, type: "VAT", status: true },
  { id: 4, name: "Excise Duty", rate: 10, type: "Duty", status: false },
];

export default function Tax() {
  const [rates, setRates] = useState(defaultRates);
  const [taxInclusive, setTaxInclusive] = useState(true);
  const [autoTax, setAutoTax] = useState(true);

  const toggleRate = (id) => setRates((prev) => prev.map((r) => r.id === id ? { ...r, status: !r.status } : r));

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-5 flex items-center gap-2">
          <Percent className="w-4 h-4 text-indigo-500" />
          Tax Configuration
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/30">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Tax Inclusive Pricing</p>
              <p className="text-xs text-slate-400 mt-0.5">Prices shown include tax</p>
            </div>
            <button onClick={() => setTaxInclusive(!taxInclusive)}>
              {taxInclusive ? <ToggleRight className="w-8 h-8 text-indigo-500" /> : <ToggleLeft className="w-8 h-8 text-slate-300 dark:text-slate-600" />}
            </button>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/30">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Auto Calculate Tax</p>
              <p className="text-xs text-slate-400 mt-0.5">Automatically apply tax on transactions</p>
            </div>
            <button onClick={() => setAutoTax(!autoTax)}>
              {autoTax ? <ToggleRight className="w-8 h-8 text-indigo-500" /> : <ToggleLeft className="w-8 h-8 text-slate-300 dark:text-slate-600" />}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Tax Rates</h3>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-all">
            <Plus className="w-3.5 h-3.5" />
            Add Rate
          </button>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-slate-700/40">
          {rates.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold ${r.status ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400" : "bg-slate-100 text-slate-400 dark:bg-slate-700"}`}>
                  {r.rate}%
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.type} • {r.rate}% rate</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleRate(r.id)} className={`relative w-10 h-5 rounded-full transition-colors ${r.status ? "bg-indigo-500" : "bg-slate-200 dark:bg-slate-600"}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${r.status ? "translate-x-5" : "translate-x-0.5"}`} />
                </button>
                <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg"><Edit className="w-3.5 h-3.5" /></button>
                <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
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
