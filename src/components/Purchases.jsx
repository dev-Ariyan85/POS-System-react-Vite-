import PurchaseOrders from "../pages/purchases/PurchaseOrders"
import Suppliers from "../pages/purchases/Suppliers"

export default function Purchases({ activeSub, onNavigate }) {
  const currentTab = activeSub || "purchase-orders"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "purchase-orders", label: "Purchase Order" },
          { id: "suppliers", label: "Suppliers" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("purchases", tab.id)}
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

      {currentTab === "purchase-orders" && <PurchaseOrders />}
      {currentTab === "suppliers" && <Suppliers />}
    </div>
  )
}
