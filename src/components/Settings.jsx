import StoreSettings from "../pages/settings/StoreSettings"
import Tax from "../pages/settings/Tax"
import InvoiceSetup from "../pages/settings/InvoiceSetup"
import Currency from "../pages/settings/Currency"
import Backup from "../pages/settings/Backup"

export default function Settings({ activeSub, onNavigate }) {
  const currentTab = activeSub || "store-settings"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "store-settings", label: "Store Settings" },
          { id: "tax", label: "Tax" },
          { id: "invoice-setup", label: "Invoice Setup" },
          { id: "currency", label: "Currency" },
          { id: "backup", label: "Backup" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onNavigate?.("settings", tab.id)}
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

      {currentTab === "store-settings" && <StoreSettings />}
      {currentTab === "tax" && <Tax />}
      {currentTab === "invoice-setup" && <InvoiceSetup />}
      {currentTab === "currency" && <Currency />}
      {currentTab === "backup" && <Backup />}
    </div>
  )
}
