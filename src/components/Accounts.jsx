import Payments from "../pages/accounts/Payments"
import Expenses from "../pages/accounts/Expenses"
import Transactions from "../pages/accounts/Transactions"

export default function Accounts({ activeSub, onNavigate }) {
  const currentTab = activeSub || "payments"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "payments", label: "Payments" },
          { id: "expenses", label: "Expenses" },
          { id: "transactions", label: "Transactions" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("accounts", tab.id)}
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

      {currentTab === "payments" && <Payments />}
      {currentTab === "expenses" && <Expenses />}
      {currentTab === "transactions" && <Transactions />}
    </div>
  )
}
