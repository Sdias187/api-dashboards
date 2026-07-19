import { StatusBadge } from "./status-badge"
import { useApi } from "../context/api-context"
import { Link } from "react-router-dom"
import type { ApiDashboard } from "../types"

function ApiCard({ dashboard }: { dashboard: ApiDashboard }) {
  const { removeApi, refreshApi } = useApi()
  const { api, health, errors } = dashboard

  return (
    <div className={`rounded-lg border ${health.status === "down" ? "border-red-800 bg-red-950/20" : health.status === "unstable" ? "border-yellow-800 bg-yellow-950/20" : "border-gray-800 bg-gray-900"} p-5 transition-colors`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <Link to={`/api/${api.id}`} className="font-semibold text-base hover:text-emerald-400 transition-colors">
            {api.name}
          </Link>
          <p className="mt-0.5 text-xs text-gray-500 font-mono truncate max-w-[260px]">{api.baseUrl}</p>
        </div>
        <StatusBadge status={health.status} />
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4 text-center text-xs">
        <div className="rounded-md bg-gray-950/50 p-2">
          <div className="text-gray-500">Latência</div>
          <div className="mt-0.5 font-mono font-medium text-gray-200">{health.lastResponseTime}ms</div>
        </div>
        <div className="rounded-md bg-gray-950/50 p-2">
          <div className="text-gray-500">Uptime</div>
          <div className="mt-0.5 font-mono font-medium text-gray-200">{health.uptimePercentage}%</div>
        </div>
        <div className="rounded-md bg-gray-950/50 p-2">
          <div className="text-gray-500">Erros</div>
          <div className="mt-0.5 font-mono font-medium text-red-400">{errors.logs.length}</div>
        </div>
      </div>

      <div className="flex gap-2">
        <Link
          to={`/api/${api.id}`}
          className="flex-1 rounded-md bg-emerald-600/10 px-3 py-1.5 text-center text-xs font-medium text-emerald-400 hover:bg-emerald-600/20 transition-colors"
        >
          Ver detalhes
        </Link>
        <button
          onClick={() => refreshApi(api.id)}
          className="rounded-md border border-gray-700 px-3 py-1.5 text-xs text-gray-400 hover:text-gray-200 transition-colors"
        >
          Atualizar
        </button>
        <button
          onClick={() => removeApi(api.id)}
          className="rounded-md border border-red-800/30 px-3 py-1.5 text-xs text-red-400 hover:bg-red-950/50 transition-colors"
        >
          Remover
        </button>
      </div>
    </div>
  )
}

export function ApiCardGrid({ dashboards }: { dashboards: ApiDashboard[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {dashboards.map((d) => (
        <ApiCard key={d.api.id} dashboard={d} />
      ))}
    </div>
  )
}
