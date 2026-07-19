import { useParams, Link } from "react-router-dom"
import { useApi } from "../context/api-context"
import { HealthCard } from "../components/health-card"
import { EndpointsTable } from "../components/endpoints-table"
import { TrafficChart } from "../components/traffic-chart"
import { PerformanceCard } from "../components/performance-card"
import { ErrorsCard } from "../components/errors-card"
import { PeriodFilter } from "../components/period-filter"
import { StatusBadge } from "../components/status-badge"
import { useState, useEffect } from "react"
import type { Period } from "../types"

export function ApiDetails() {
  const { id } = useParams<{ id: string }>()
  const { dashboards, refreshApi } = useApi()
  const [period, setPeriod] = useState<Period["value"]>("24h")
  const [sections, setSections] = useState({
    health: true,
    endpoints: true,
    traffic: true,
    performance: true,
    errors: true,
  })

  const dashboard = dashboards.find((d) => d.api.id === id)

  useEffect(() => {
    const interval = setInterval(() => {
      if (id) refreshApi(id)
    }, 30_000)
    return () => clearInterval(interval)
  }, [id, refreshApi])

  if (!dashboard) {
    return (
      <div className="py-16 text-center">
        <p className="text-gray-500">API não encontrada.</p>
        <Link to="/" className="mt-2 inline-block text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
          Voltar para o início
        </Link>
      </div>
    )
  }

  const { api, health, endpoints, traffic, performance, errors } = dashboard

  function toggleSection(key: keyof typeof sections) {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">&larr; Voltar</Link>
            <h1 className="text-xl font-bold">{api.name}</h1>
            <StatusBadge status={health.status} />
          </div>
          <p className="mt-1 text-xs text-gray-500 font-mono">{api.baseUrl}</p>
        </div>
        <div className="flex items-center gap-3">
          <PeriodFilter selected={period} onChange={setPeriod} />
          <button
            onClick={() => refreshApi(api.id)}
            className="rounded-md border border-gray-700 px-3 py-1.5 text-xs text-gray-400 hover:text-gray-200 transition-colors"
          >
            Atualizar
          </button>
        </div>
      </div>

      <CollapsibleSection title="Health Check" open={sections.health} onToggle={() => toggleSection("health")}>
        <HealthCard data={health} />
      </CollapsibleSection>

      <CollapsibleSection title="Endpoints Monitorados" open={sections.endpoints} onToggle={() => toggleSection("endpoints")}>
        <EndpointsTable data={endpoints} />
      </CollapsibleSection>

      <CollapsibleSection title="Tráfego e Uso" open={sections.traffic} onToggle={() => toggleSection("traffic")}>
        <TrafficChart data={traffic} />
      </CollapsibleSection>

      <CollapsibleSection title="Performance" open={sections.performance} onToggle={() => toggleSection("performance")}>
        <PerformanceCard data={performance} />
      </CollapsibleSection>

      <CollapsibleSection title="Erros e Alertas" open={sections.errors} onToggle={() => toggleSection("errors")}>
        <ErrorsCard data={errors} />
      </CollapsibleSection>
    </div>
  )
}

function CollapsibleSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900/50 overflow-hidden">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-5 py-3 text-left transition-colors hover:bg-gray-800/50"
      >
        <h2 className="font-semibold text-gray-200">{title}</h2>
        <svg
          className={`h-4 w-4 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  )
}
