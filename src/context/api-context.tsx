import { createContext, useContext, useCallback, useState, type ReactNode } from "react"
import type { ApiDashboard } from "../types"
import { generateApiDashboard, refreshDashboardData } from "../mocks/api-generator"

interface ApiContextType {
  dashboards: ApiDashboard[]
  addApi: (name: string, baseUrl: string, description: string) => void
  removeApi: (id: string) => void
  refreshAll: () => void
  refreshApi: (id: string) => void
}

const ApiContext = createContext<ApiContextType | null>(null)

export function ApiProvider({ children }: { children: ReactNode }) {
  const [dashboards, setDashboards] = useState<ApiDashboard[]>([])

  const addApi = useCallback((name: string, baseUrl: string, description: string) => {
    const dashboard = generateApiDashboard(name, baseUrl, description)
    setDashboards((prev) => [...prev, dashboard])
  }, [])

  const removeApi = useCallback((id: string) => {
    setDashboards((prev) => prev.filter((d) => d.api.id !== id))
  }, [])

  const refreshAll = useCallback(() => {
    setDashboards((prev) => prev.map(refreshDashboardData))
  }, [])

  const refreshApi = useCallback((id: string) => {
    setDashboards((prev) =>
      prev.map((d) => (d.api.id === id ? refreshDashboardData(d) : d))
    )
  }, [])

  return (
    <ApiContext.Provider value={{ dashboards, addApi, removeApi, refreshAll, refreshApi }}>
      {children}
    </ApiContext.Provider>
  )
}

export function useApi(): ApiContextType {
  const ctx = useContext(ApiContext)
  if (!ctx) throw new Error("useApi must be used within ApiProvider")
  return ctx
}
