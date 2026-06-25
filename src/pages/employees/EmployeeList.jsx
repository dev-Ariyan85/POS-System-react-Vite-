import { useState } from "react";
import { Search, Plus, Users, UserCheck, UserX, Briefcase, Eye, Edit, Trash2, ChevronLeft, ChevronRight, Phone, Mail } from "lucide-react";

const employees = [
  { id: 1, name: "Rafiq Hasan", role: "Store Manager", dept: "Management", email: "rafiq@example.com", phone: "+880 1711-111111", salary: 45000, status: "Active", joined: "Jan 2023", avatar: "RH" },
  { id: 2, name: "Shamima Akter", role: "Sales Associate", dept: "Sales", email: "shamima@example.com", phone: "+880 1711-222222", salary: 25000, status: "Active", joined: "Mar 2024", avatar: "SA" },
  { id: 3, name: "Kabir Hossain", role: "Cashier", dept: "Accounts", email: "kabir@example.com", phone: "+880 1711-333333", salary: 22000, status: "Active", joined: "Jun 2023", avatar: "KH" },
  { id: 4, name: "Nasrin Sultana", role: "Inventory Clerk", dept: "Inventory", email: "nasrin@example.com", phone: "+880 1711-444444", salary: 20000, status: "Active", joined: "Feb 2024", avatar: "NS" },
  { id: 5, name: "Jahidul Islam", role: "Delivery Driver", dept: "Logistics", email: "jahid@example.com", phone: "+880 1711-555555", salary: 18000, status: "Inactive", joined: "Aug 2023", avatar: "JI" },
  { id: 6, name: "Moniara Begum", role: "Customer Support", dept: "Support", email: "moniara@example.com", phone: "+880 1711-666666", salary: 20000, status: "Active", joined: "Apr 2024", avatar: "MB" },
  { id: 7, name: "Sabbir Ahmed", role: "Security Guard", dept: "Security", email: "sabbir@example.com", phone: "+880 1711-777777", salary: 15000, status: "Active", joined: "Sep 2022", avatar: "SA" },
  { id: 8, name: "Fahim Karim", role: "Sales Associate", dept: "Sales", email: "fahim@example.com", phone: "+880 1711-888888", salary: 25000, status: "Inactive", joined: "Oct 2024", avatar: "FK" },
];

export default function EmployeeList() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const stats = [
    { label: "Total Employees", value: employees.length, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Active", value: employees.filter((e) => e.status === "Active").length, icon: UserCheck, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Inactive", value: employees.filter((e) => e.status === "Inactive").length, icon: UserX, color: "text-rose-500", bg: "bg-rose-500/10" },
    { label: "Departments", value: [...new Set(employees.map((e) => e.dept))].length, icon: Briefcase, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  const departments = [...new Set(employees.map((e) => e.dept))];

  const filtered = employees.filter((e) => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === "All" || e.dept === dept;
    return matchSearch && matchDept;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 transition-all hover:shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={dept}
            onChange={(e) => { setDept(e.target.value); setPage(1); }}
            className="bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300 focus:outline-none"
          >
            <option value="All">All Departments</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
            <Plus className="w-4 h-4" />
            Add Employee
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Employee</th>
                <th className="text-left py-3 px-4">Department</th>
                <th className="text-left py-3 px-4">Contact</th>
                <th className="text-right py-3 px-4">Salary</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Joined</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                        {e.avatar}
                      </div>
                      <div>
                        <span className="font-medium text-slate-800 dark:text-slate-200 block">{e.name}</span>
                        <span className="text-xs text-slate-400">{e.role}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded font-medium text-slate-500">{e.dept}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Mail className="w-3 h-3" />
                        {e.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone className="w-3 h-3" />
                        {e.phone}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">৳{e.salary.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      e.status === "Active"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${e.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}`} />
                      {e.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-400">{e.joined}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-sm text-slate-400">No employees found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                  p === page
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
                }`}
              >
                {p}
              </button>
            ))}
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-600">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
