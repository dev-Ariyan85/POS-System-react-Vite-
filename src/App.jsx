import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "motion/react"
import Layout from "./layout/Layout"
import Dashboard from "./components/Dashboard"
import Sales from "./components/Sales"
import Products from "./components/Products"
import Inventory from "./components/Inventory"
import Purchases from "./components/Purchases"
import Customers from "./components/Customers"
import Employees from "./components/Employees"
import Accounts from "./components/Accounts"
import Reports from "./components/Reports"
import Users from "./components/Users"
import Notifications from "./components/Notifications"
import Settings from "./components/Settings"

const pages = {
  dashboard: Dashboard,
  sales: Sales,
  products: Products,
  inventory: Inventory,
  purchases: Purchases,
  customers: Customers,
  employees: Employees,
  accounts: Accounts,
  reports: Reports,
  users: Users,
  notifications: Notifications,
  settings: Settings,
}

export default function App() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [activeSub, setActiveSub] = useState(null)
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme")
    if (saved) return saved === "dark"
    return window.matchMedia("(prefers-color-scheme: dark)").matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
    localStorage.setItem("theme", dark ? "dark" : "light")
  }, [dark])

  const handleNavigate = (section, sub) => {
    setActiveSection(section)
    setActiveSub(sub)
  }

  const PageComponent = pages[activeSection] || Dashboard
  const pageKey = activeSub ? `${activeSection}-${activeSub}` : activeSection

  return (
    <Layout
      activeSection={activeSection}
      activeSub={activeSub}
      dark={dark}
      onToggleDark={() => setDark((prev) => !prev)}
      onNavigate={handleNavigate}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
        >
          <PageComponent activeSub={activeSub} onNavigate={handleNavigate} />
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}
