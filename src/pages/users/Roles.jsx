import { useState } from "react";
import { Shield, Users, Settings, Eye, Edit, Trash2, Plus, Check, X } from "lucide-react";

const rolesData = [
  { id: 1, name: "Admin", desc: "Full system access with all permissions", users: 1, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-200 dark:border-purple-800" },
  { id: 2, name: "Manager", desc: "Can manage sales, products, inventory, and staff", users: 3, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-200 dark:border-blue-800" },
  { id: 3, name: "Staff", desc: "Can process sales and view basic reports", users: 8, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-800" },
  { id: 4, name: "Viewer", desc: "Read-only access to dashboards and reports", users: 2, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-200 dark:border-amber-800" },
];

const allPermissions = [
  { id: "dashboard", label: "Dashboard" },
  { id: "sales", label: "Sales" },
  { id: "products", label: "Products" },
  { id: "inventory", label: "Inventory" },
  { id: "purchases", label: "Purchases" },
  { id: "customers", label: "Customers" },
  { id: "employees", label: "Employees" },
  { id: "accounts", label: "Accounts" },
  { id: "reports", label: "Reports" },
  { id: "users", label: "User Management" },
  { id: "settings", label: "Settings" },
];

const rolePermissions = {
  Admin: allPermissions.map(() => true),
  Manager: allPermissions.map(() => true),
  Staff: allPermissions.map((_, i) => [1, 2, 3, 5, 6].includes(i)),
  Viewer: allPermissions.map((_, i) => [0, 8].includes(i)),
};

export default function Roles() {
  const [selectedRole, setSelectedRole] = useState("Admin");
  const [permissions, setPermissions] = useState(rolePermissions);

  const togglePermission = (roleName, permIndex) => {
    setPermissions((prev) => ({
      ...prev,
      [roleName]: prev[roleName].map((v, i) => i === permIndex ? !v : v),
    }));
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {rolesData.map((role) => {
          const Icon = role.name === "Admin" ? Shield : role.name === "Manager" ? Settings : role.name === "Staff" ? Users : Eye;
          return (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.name)}
              className={`bg-white dark:bg-slate-800 rounded-xl border-2 p-4 text-left transition-all hover:shadow-sm ${
                selectedRole === role.name
                  ? `${role.border} shadow-sm`
                  : "border-slate-200 dark:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${role.bg}`}>
                  <Icon className={`w-5 h-5 ${role.color}`} />
                </div>
                {selectedRole === role.name && (
                  <span className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                )}
              </div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{role.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{role.desc}</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                <Users className="w-3.5 h-3.5" />
                <span>{role.users} user{role.users > 1 ? "s" : ""}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {selectedRole} Permissions
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {permissions[selectedRole].filter(Boolean).length} of {allPermissions.length} permissions granted
            </p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all">
            <Plus className="w-3.5 h-3.5" />
            Add Permission
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          {allPermissions.map((perm, i) => {
            const enabled = permissions[selectedRole]?.[i];
            return (
              <button
                key={perm.id}
                onClick={() => togglePermission(selectedRole, i)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  enabled
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                    : "bg-slate-50 text-slate-500 dark:bg-slate-700/30 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/50"
                }`}
              >
                <span className="capitalize">{perm.label}</span>
                {enabled ? (
                  <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                ) : (
                  <X className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Quick Actions</h3>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-950/50 transition-colors">
            <Plus className="w-3.5 h-3.5" />
            Create New Role
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-950/50 transition-colors">
            <Edit className="w-3.5 h-3.5" />
            Edit Role
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 text-xs font-semibold hover:bg-rose-100 dark:hover:bg-rose-950/50 transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
            Delete Role
          </button>
        </div>
      </div>
    </div>
  );
}
