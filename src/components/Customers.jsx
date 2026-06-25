import CustomerList from "../pages/customers/CustomerList"
import CustomerGroups from "../pages/customers/CustomerGroups"

export default function Customers({ activeSub, onNavigate }) {
  const currentTab = activeSub || "customer-list"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "customer-list", label: "Customers" },
          { id: "customer-groups", label: "Customer Groups" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("customers", tab.id)}
            className={`px-4 py-2 text-sm rounded-md font-medium transition-colors ${
              currentTab === tab.id
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {currentTab === "customer-list" && <CustomerList />}
      {currentTab === "customer-groups" && <CustomerGroups />}
    </div>
  )
}
