import SalesReport from "../pages/reports/SalesReport"
import PurchaseReport from "../pages/reports/PurchaseReport"
import InventoryReport from "../pages/reports/InventoryReport"
import ProfitLoss from "../pages/reports/ProfitLoss"

export default function Reports({ activeSub, onNavigate }) {
  const currentTab = activeSub || "sales-report"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "sales-report", label: "Sales Report" },
          { id: "purchase-report", label: "Purchase Report" },
          { id: "inventory-report", label: "Inventory Report" },
          { id: "profit-loss", label: "Profit & Loss" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("reports", tab.id)}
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

      {currentTab === "sales-report" && <SalesReport />}
      {currentTab === "purchase-report" && <PurchaseReport />}
      {currentTab === "inventory-report" && <InventoryReport />}
      {currentTab === "profit-loss" && <ProfitLoss />}
    </div>
  )
}
