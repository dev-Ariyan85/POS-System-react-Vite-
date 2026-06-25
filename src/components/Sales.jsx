import NewSales from "../pages/sales/NewSales"
import SaleList from "../pages/sales/SaleList"
import Returns from "../pages/sales/Returns"

export default function Sales({ activeSub, onNavigate }) {
  const currentTab = activeSub || "new-sale"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "new-sale", label: "New Sale" },
          { id: "sales-list", label: "Sales List" },
          { id: "returns", label: "Returns" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("sales", tab.id)}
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

      {currentTab === "new-sale" && <NewSales />}
      {currentTab === "sales-list" && <SaleList />}
      {currentTab === "returns" && <Returns />}
    </div>
  )
}
