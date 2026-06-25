import Sidebar from "./Sidebar"
import Navbar from "./Navbar"

export default function Layout({ activeSection, activeSub, dark, onToggleDark, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors">
      <Sidebar
        activeSection={activeSection}
        activeSub={activeSub}
        dark={dark}
        onToggleDark={onToggleDark}
        onNavigate={onNavigate}
      />

      <main style={{ marginLeft: "var(--sidebar-w)" }} className="min-h-screen">
        <Navbar
          dark={dark}
          onToggleDark={onToggleDark}
          activeSection={activeSection}
          activeSub={activeSub}
        />

        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
