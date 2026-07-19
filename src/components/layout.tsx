import { Outlet, Link } from "react-router-dom"
import { useApi } from "../context/api-context"

export function Layout() {
  const { dashboards } = useApi()
  const totalErrors = dashboards.reduce((acc, d) => acc + d.errors.logs.length, 0)
  const downApis = dashboards.filter((d) => d.health.status === "down").length

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-bold tracking-tight hover:text-emerald-400 transition-colors">
            API Dashboards
          </Link>
          <div className="flex items-center gap-4 text-sm">
            {dashboards.length > 0 && (
              <>
                <span className="text-gray-400">
                  {dashboards.length} API{dashboards.length > 1 ? "s" : ""}
                </span>
                {totalErrors > 0 && (
                  <span className="text-red-400">{totalErrors} erro{totalErrors > 1 ? "s" : ""}</span>
                )}
                {downApis > 0 && (
                  <span className="text-red-500 font-medium">{downApis} fora do ar</span>
                )}
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
