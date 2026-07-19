import type { TrafficData } from "../types"
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from "recharts"

function formatHour(iso: string): string {
  const d = new Date(iso)
  return `${String(d.getHours()).padStart(2, "0")}:00`
}

export function TrafficChart({ data }: { data: TrafficData }) {
  const volumeData = data.volumeHistory.map((p) => ({ time: formatHour(p.time), requisições: p.requests }))

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 p-5">
      <h3 className="mb-4 font-semibold text-gray-200">Tráfego e Uso</h3>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <div className="mb-2 text-xs text-gray-500">Volume de Requisições (últimas 24h)</div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#6b7280" }} tickLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: "#6b7280" }} tickLine={false} axisLine={false} width={45} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#111827", border: "1px solid #374151", borderRadius: "6px", fontSize: "12px" }}
                  labelStyle={{ color: "#9ca3af" }}
                />
                <Area type="monotone" dataKey="requisições" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} strokeWidth={1.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div>
          <div className="mb-2 text-xs text-gray-500">Distribuição por Status</div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.statusDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  innerRadius={40}
                >
                  {data.statusDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#111827", border: "1px solid #374151", borderRadius: "6px", fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-xs text-gray-400">
            {data.statusDistribution.map((s) => (
              <span key={s.name} className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      {data.peaks.length > 0 && (
        <div className="mt-3 rounded-md bg-yellow-950/20 border border-yellow-800/30 px-3 py-2">
          <span className="text-xs font-medium text-yellow-400">
            Picos detectados: {data.peaks.map((p) => `${formatHour(p.time)} (${p.requests} req)`).join(" · ")}
          </span>
        </div>
      )}
    </div>
  )
}
