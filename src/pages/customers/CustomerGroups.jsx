import { useState } from "react";
import { Search, Users, Crown, ShoppingBag, UserPlus, Star, Percent, Tag, ArrowRight, Plus, Edit, Trash2, ChevronRight } from "lucide-react";

const groups = [
  { id: 1, name: "VIP Customers", desc: "Top spending customers with exclusive benefits", members: 24, discount: 15, minSpent: "৳50,000", icon: Crown, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-200 dark:border-amber-800" },
  { id: 2, name: "Wholesalers", desc: "Bulk purchasers with special trade pricing", members: 38, discount: 20, minSpent: "৳1,00,000", icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-200 dark:border-blue-800" },
  { id: 3, name: "Regular Customers", desc: "Standard retail customers", members: 156, discount: 5, minSpent: "৳5,000", icon: Users, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-800" },
  { id: 4, name: "New Customers", desc: "First-time buyers within 30 days", members: 18, discount: 10, minSpent: "৳0", icon: UserPlus, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-200 dark:border-purple-800" },
  { id: 5, name: "Loyalty Program", desc: "Reward members with accumulated points", members: 89, discount: 12, minSpent: "৳25,000", icon: Star, color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-200 dark:border-rose-800" },
  { id: 6, name: "Seasonal Offer", desc: "Customers eligible for seasonal promotions", members: 45, discount: 8, minSpent: "৳10,000", icon: Tag, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-200 dark:border-cyan-800" },
];

export default function CustomerGroups() {
  const [search, setSearch] = useState("");

  const filtered = groups.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) || g.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search groups..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
          <Plus className="w-4 h-4" />
          New Group
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.id}
              className={`bg-white dark:bg-slate-800 rounded-xl border ${group.border} shadow-sm p-5 hover:shadow-md transition-all duration-200 group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2.5 rounded-xl ${group.bg}`}>
                  <Icon className={`w-5 h-5 ${group.color}`} />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg">
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1">{group.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">{group.desc}</p>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-700/30">
                  <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{group.members}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Members</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-700/30">
                  <div className="flex items-center justify-center gap-0.5">
                    <Percent className="w-3 h-3 text-indigo-500" />
                    <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{group.discount}%</p>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">Discount</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-700/30">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{group.minSpent}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Min. Spend</p>
                </div>
              </div>

              <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700/30 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <span>View Members</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
