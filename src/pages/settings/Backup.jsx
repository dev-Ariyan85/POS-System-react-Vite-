import { useState } from "react";
import { Download, Upload, Clock, Database, RefreshCw, ChevronRight, FileText, Trash2, RotateCcw } from "lucide-react";

const backupHistory = [
  { id: 1, name: "backup-2026-06-25", size: "128 MB", date: "25 Jun 2026 03:00 AM", type: "Auto", status: "Success" },
  { id: 2, name: "backup-2026-06-24", size: "125 MB", date: "24 Jun 2026 03:00 AM", type: "Auto", status: "Success" },
  { id: 3, name: "backup-2026-06-23", size: "122 MB", date: "23 Jun 2026 03:00 AM", type: "Auto", status: "Success" },
  { id: 4, name: "manual-backup-001", size: "120 MB", date: "22 Jun 2026 10:30 AM", type: "Manual", status: "Success" },
  { id: 5, name: "backup-2026-06-22", size: "118 MB", date: "22 Jun 2026 03:00 AM", type: "Auto", status: "Failed" },
];

export default function Backup() {
  const [autoBackup, setAutoBackup] = useState(true);
  const [backupHour, setBackupHour] = useState("03:00");

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 flex flex-col items-center text-center">
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 mb-3">
            <Database className="w-6 h-6 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">128 MB</p>
          <p className="text-xs text-slate-400 mt-1">Latest Backup Size</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 flex flex-col items-center text-center">
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 mb-3">
            <Clock className="w-6 h-6 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">5</p>
          <p className="text-xs text-slate-400 mt-1">Total Backups</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 flex flex-col items-center text-center">
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 mb-3">
            <RefreshCw className="w-6 h-6 text-amber-500" />
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">Daily</p>
          <p className="text-xs text-slate-400 mt-1">Backup Schedule</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-4">Manual Backup</h3>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-all">
            <Download className="w-4 h-4" />
            Create Backup Now
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition-all">
            <Upload className="w-4 h-4" />
            Restore Backup
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-4">Auto Backup Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/30">
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Enable Auto Backup</p>
              <p className="text-xs text-slate-400 mt-0.5">Automatically backup data daily</p>
            </div>
            <div className="flex items-center gap-3">
              <select value="daily" className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-xs text-slate-600 dark:text-slate-300">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
              <input type="time" value={backupHour} onChange={(e) => setBackupHour(e.target.value)} className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-xs" />
              <button onClick={() => setAutoBackup(!autoBackup)} className={`relative w-10 h-5 rounded-full transition-colors ${autoBackup ? "bg-indigo-500" : "bg-slate-200 dark:bg-slate-600"}`}>
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${autoBackup ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700/60">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Backup History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">File Name</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-center py-3 px-4">Size</th>
                <th className="text-center py-3 px-4">Type</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {backupHistory.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-indigo-400" />
                      <span className="font-medium text-slate-700 dark:text-slate-200 text-xs">{b.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-500">{b.date}</td>
                  <td className="py-3 px-4 text-center text-xs text-slate-500">{b.size}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      b.type === "Auto" ? "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400" : "bg-purple-50 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400"
                    }`}>{b.type}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      b.status === "Success" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30" : "bg-rose-50 text-rose-700 dark:bg-rose-950/30"
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg"><Download className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-lg"><RotateCcw className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
