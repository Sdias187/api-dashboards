import type { EndpointMetric } from "../types"

const methodColors: Record<string, string> = {
  GET: "text-green-500",
  POST: "text-blue-500",
  PUT: "text-yellow-500",
  DELETE: "text-red-500",
  PATCH: "text-purple-500",
}

export function EndpointsTable({ data }: { data: EndpointMetric[] }) {
  const sorted = [...data].sort((a, b) => b.callCount - a.callCount)

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 p-5">
      <h3 className="mb-4 font-semibold text-gray-200">Endpoints Monitorados</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 text-xs text-gray-500 uppercase">
              <th className="pb-2 pr-4 text-left font-medium">Método</th>
              <th className="pb-2 pr-4 text-left font-medium">Endpoint</th>
              <th className="pb-2 pr-4 text-right font-medium">Chamadas</th>
              <th className="pb-2 pr-4 text-right font-medium">Latência Média</th>
              <th className="pb-2 text-right font-medium">Taxa de Erro</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((ep) => (
              <tr key={`${ep.method}-${ep.path}`} className="border-b border-gray-800/50 text-gray-300">
                <td className={`py-2.5 pr-4 font-mono text-xs font-semibold ${methodColors[ep.method]}`}>
                  {ep.method}
                </td>
                <td className="py-2.5 pr-4 font-mono text-xs">{ep.path}</td>
                <td className="py-2.5 pr-4 text-right font-mono text-xs">{ep.callCount.toLocaleString()}</td>
                <td className="py-2.5 pr-4 text-right font-mono text-xs">{ep.avgResponseTime}ms</td>
                <td className={`py-2.5 text-right font-mono text-xs ${ep.errorRate > 5 ? "text-red-400" : ep.errorRate > 2 ? "text-yellow-400" : "text-gray-300"}`}>
                  {ep.errorRate}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
