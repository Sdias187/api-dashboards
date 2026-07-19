import { useState, useEffect } from "react"
import { useApi } from "../context/api-context"
import { RegisterForm } from "../components/register-form"
import { ApiCardGrid } from "../components/api-card"
import { PeriodFilter } from "../components/period-filter"
import type { Period } from "../types"

export function Home() {
  const { dashboards, refreshAll } = useApi()
  const [period, setPeriod] = useState<Period["value"]>("24h")

  useEffect(() => {
    const interval = setInterval(refreshAll, 30_000)
    return () => clearInterval(interval)
  }, [refreshAll])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">APIs</h1>
          <p className="mt-1 text-sm text-gray-500">
            {dashboards.length} API{dashboards.length !== 1 ? "s" : ""} cadastrada{dashboards.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <PeriodFilter selected={period} onChange={setPeriod} />
          <button
            onClick={refreshAll}
            className="rounded-md border border-gray-700 px-3 py-1.5 text-xs text-gray-400 hover:text-gray-200 transition-colors"
          >
            Atualizar todas
          </button>
        </div>
      </div>

      {dashboards.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-800 p-12 text-center">
          <svg className="mx-auto h-10 w-10 text-gray-700 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-gray-500 text-sm">Nenhuma API cadastrada ainda.</p>
          <p className="text-gray-600 text-xs mt-1">Cadastre uma API para começar a monitorar.</p>
        </div>
      ) : (
        <ApiCardGrid dashboards={dashboards} />
      )}

      <RegisterForm />
    </div>
  )
}
