import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Calendar, Clock, Users, Sun, Moon, Sunset } from "lucide-react";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const shifts = [
  { id: 1, day: "Sun", name: "Rafiq Hasan", role: "Store Manager", shift: "Morning", time: "08:00 - 16:00", color: "bg-indigo-100 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300" },
  { id: 2, day: "Sun", name: "Shamima Akter", role: "Sales Associate", shift: "Morning", time: "08:00 - 16:00", color: "bg-emerald-100 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300" },
  { id: 3, day: "Sun", name: "Kabir Hossain", role: "Cashier", shift: "Morning", time: "08:00 - 16:00", color: "bg-amber-100 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300" },
  { id: 4, day: "Mon", name: "Rafiq Hasan", role: "Store Manager", shift: "Morning", time: "08:00 - 16:00", color: "bg-indigo-100 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300" },
  { id: 5, day: "Mon", name: "Shamima Akter", role: "Sales Associate", shift: "Evening", time: "14:00 - 22:00", color: "bg-emerald-100 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300" },
  { id: 6, day: "Mon", name: "Nasrin Sultana", role: "Inventory Clerk", shift: "Morning", time: "08:00 - 16:00", color: "bg-purple-100 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300" },
  { id: 7, day: "Tue", name: "Rafiq Hasan", role: "Store Manager", shift: "Morning", time: "08:00 - 16:00", color: "bg-indigo-100 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300" },
  { id: 8, day: "Tue", name: "Moniara Begum", role: "Customer Support", shift: "Morning", time: "08:00 - 16:00", color: "bg-rose-100 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300" },
  { id: 9, day: "Tue", name: "Sabbir Ahmed", role: "Security Guard", shift: "Night", time: "22:00 - 06:00", color: "bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300" },
  { id: 10, day: "Wed", name: "Kabir Hossain", role: "Cashier", shift: "Morning", time: "08:00 - 16:00", color: "bg-amber-100 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300" },
  { id: 11, day: "Wed", name: "Nasrin Sultana", role: "Inventory Clerk", shift: "Evening", time: "14:00 - 22:00", color: "bg-purple-100 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300" },
  { id: 12, day: "Thu", name: "Shamima Akter", role: "Sales Associate", shift: "Morning", time: "08:00 - 16:00", color: "bg-emerald-100 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300" },
  { id: 13, day: "Thu", name: "Moniara Begum", role: "Customer Support", shift: "Evening", time: "14:00 - 22:00", color: "bg-rose-100 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300" },
  { id: 14, day: "Fri", name: "Sabbir Ahmed", role: "Security Guard", shift: "Night", time: "22:00 - 06:00", color: "bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300" },
  { id: 15, day: "Sat", name: "Kabir Hossain", role: "Cashier", shift: "Evening", time: "14:00 - 22:00", color: "bg-amber-100 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300" },
  { id: 16, day: "Sat", name: "Nasrin Sultana", role: "Inventory Clerk", shift: "Morning", time: "08:00 - 16:00", color: "bg-purple-100 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300" },
];

const shiftIcons = { Morning: Sun, Evening: Sunset, Night: Moon };

const employees = [...new Map(shifts.map((s) => [s.name, { name: s.name, role: s.role }])).values()];

export default function Schedule() {
  const [weekOffset, setWeekOffset] = useState(0);

  const getShiftsForDay = (day) => shifts.filter((s) => s.day === day);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setWeekOffset((p) => p - 1)} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600">
            <ChevronLeft className="w-4 h-4 text-slate-500" />
          </button>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Week of 22 Jun 2026</span>
          </div>
          <button onClick={() => setWeekOffset((p) => p + 1)} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600">
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </button>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
          <Plus className="w-4 h-4" />
          Add Shift
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-[160px_repeat(7,1fr)] border-b border-slate-100 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-800/50">
              <div className="p-3 text-xs font-semibold text-slate-400 uppercase tracking-wider border-r border-slate-100 dark:border-slate-700/60 flex items-center gap-2">
                <Users className="w-3.5 h-3.5" />
                Employee
              </div>
              {weekDays.map((day, i) => (
                <div key={day} className={`p-3 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider ${i < 6 ? "border-r border-slate-100 dark:border-slate-700/60" : ""}`}>
                  {day}
                </div>
              ))}
            </div>

            {employees.map((emp) => (
              <div key={emp.name} className="grid grid-cols-[160px_repeat(7,1fr)] border-b border-slate-50 dark:border-slate-700/40 last:border-0">
                <div className="p-3 border-r border-slate-50 dark:border-slate-700/40">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                      {emp.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">{emp.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{emp.role}</p>
                    </div>
                  </div>
                </div>
                {weekDays.map((day, i) => {
                  const dayShifts = shifts.filter((s) => s.name === emp.name && s.day === day);
                  return (
                    <div key={`${emp.name}-${day}`} className={`p-2 min-h-[68px] ${i < 6 ? "border-r border-slate-50 dark:border-slate-700/40" : ""}`}>
                      {dayShifts.length > 0 ? dayShifts.map((s) => {
                        const ShiftIcon = shiftIcons[s.shift];
                        return (
                          <div key={s.id} className={`p-2 rounded-lg border text-xs ${s.color} h-full`}>
                            <div className="flex items-center gap-1 mb-1">
                              <ShiftIcon className="w-3 h-3 shrink-0" />
                              <span className="font-semibold">{s.shift}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] opacity-75">
                              <Clock className="w-2.5 h-2.5 shrink-0" />
                              {s.time}
                            </div>
                          </div>
                        );
                      }) : (
                        <div className="h-full flex items-center justify-center">
                          <span className="text-[10px] text-slate-300 dark:text-slate-600">—</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-500 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3">
        <div className="flex items-center gap-1.5">
          <Sun className="w-3.5 h-3.5 text-amber-500" />
          <span>Morning (08:00 - 16:00)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Sunset className="w-3.5 h-3.5 text-orange-500" />
          <span>Evening (14:00 - 22:00)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Moon className="w-3.5 h-3.5 text-indigo-400" />
          <span>Night (22:00 - 06:00)</span>
        </div>
      </div>
    </div>
  );
}
