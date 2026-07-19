import type { ErrorData } from "../types"

export function ErrorsCard({ data }: { data: ErrorData }) {
  function formatTime(iso: string): string {
    const d = new Date(iso)
    return d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 p-5">
      <h3 className="mb-4 font-semibold text-gray-200">Erros e Alertas</h3>

      {data.logs.length === 0 ? (
        <p className="text-sm text-green-400 py-4 text-center">Nenhum erro registrado no período.</p>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {data.byCategory.map((cat) => (
              <div key={cat.category} className="rounded-md bg-gray-950/50 p-2 text-center">
                <div className="text-xs text-gray-500">{cat.category}</div>
                <div className="mt-0.5 font-mono text-sm font-semibold" style={{ color: cat.color }}>
                  {cat.count}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-4 space-y-1.5">
            {data.thresholds && (
              <>
                <ThresholdRow label="Taxa de Erro" value={`${data.thresholds.errorRate.value}%`} status={data.thresholds.errorRate.status} />
                <ThresholdRow label="Latência (p99)" value={`${data.thresholds.latency.value}ms`} status={data.thresholds.latency.status} />
                <ThresholdRow label="Uptime" value={`${data.thresholds.uptime.value}%`} status={data.thresholds.uptime.status} />
              </>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-xs text-gray-500 uppercase">
                  <th className="pb-2 pr-3 text-left font-medium">Timestamp</th>
                  <th className="pb-2 pr-3 text-left font-medium">Endpoint</th>
                  <th className="pb-2 pr-3 text-right font-medium">Status</th>
                  <th className="pb-2 text-left font-medium">Mensagem</th>
                </tr>
              </thead>
              <tbody>
                {data.logs.map((log, i) => (
                  <tr key={i} className="border-b border-gray-800/50 text-xs text-gray-400">
                    <td className="py-2 pr-3 font-mono whitespace-nowrap">{formatTime(log.timestamp)}</td>
                    <td className="py-2 pr-3 font-mono">{log.endpoint}</td>
                    <td className={`py-2 pr-3 text-right font-mono ${log.status >= 500 ? "text-red-400" : "text-yellow-400"}`}>
                      {log.status}
                    </td>
                    <td className="py-2">{log.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

function ThresholdRow({ label, value, status }: { label: string; value: string; status: "ok" | "warn" | "critical" }) {
  const colors = { ok: "text-green-400 bg-green-500/10 border-green-800/30", warn: "text-yellow-400 bg-yellow-500/10 border-yellow-800/30", critical: "text-red-400 bg-red-500/10 border-red-800/30" }
  return (
    <div className={`flex items-center justify-between rounded-md border px-3 py-1.5 ${colors[status]}`}>
      <span className="text-xs">{label}</span>
      <span className="font-mono text-xs font-semibold">{value}</span>
    </div>
  )
}
