import StockList from "../pages/inventory/StockList"
import StockAdjustments from "../pages/inventory/StockAdjustments"
import StockTransfer from "../pages/inventory/StockTransfer"

export default function Inventory({ activeSub, onNavigate }) {
  const currentTab = activeSub || "stock-list"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "stock-list", label: "Stock" },
          { id: "stock-adjustments", label: "Stock Adjustment" },
          { id: "stock-transfer", label: "Stock Transfer" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("inventory", tab.id)}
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

      {currentTab === "stock-list" && <StockList />}
      {currentTab === "stock-adjustments" && <StockAdjustments />}
      {currentTab === "stock-transfer" && <StockTransfer />}
    </div>
  )
}
