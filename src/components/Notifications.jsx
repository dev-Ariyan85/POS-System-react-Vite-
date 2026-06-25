import Alerts from "../pages/notifications/Alerts"
import Messages from "../pages/notifications/Messages"

export default function Notifications({ activeSub }) {
  const currentTab = activeSub || "alerts"

  return (
    <div>
      <div className="flex gap-1 mb-6 bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm w-fit flex-wrap">
        {[
          { id: "alerts", label: "Alerts" },
          { id: "messages", label: "Messages" },
        ].map((tab) => (
          <span
            key={tab.id}
            className={`px-4 py-2 text-sm rounded-md font-medium transition-colors cursor-default ${
              currentTab === tab.id
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            {tab.label}
          </span>
        ))}
      </div>

      {currentTab === "alerts" && <Alerts />}
      {currentTab === "messages" && <Messages />}
    </div>
  )
}
