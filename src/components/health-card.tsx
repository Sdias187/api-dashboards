import { StatusBadge } from "./status-badge"
import type { HealthData } from "../types"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"

function formatTime(iso: string): string {
  const d = new Date(iso)
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
}

export function HealthCard({ data }: { data: HealthData }) {
  const chartData = data.latencyHistory.map((p) => ({ time: formatTime(p.time), latência: p.value }))
  const avgLatency = Math.round(data.latencyHistory.reduce((s, p) => s + p.value, 0) / data.latencyHistory.length)

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-200">Health Check</h3>
        <StatusBadge status={data.status} />
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <MetricBox label="Status" value={String(data.lastStatusCode)} />
        <MetricBox label="Latência" value={`${data.lastResponseTime}ms`} />
        <MetricBox label="Uptime 24h" value={`${data.uptimePercentage}%`} />
      </div>

      <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
        <span>Latência (média: {avgLatency}ms)</span>
      </div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#6b7280" }} tickLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 10, fill: "#6b7280" }} tickLine={false} axisLine={false} width={45} />
            <Tooltip
              contentStyle={{ backgroundColor: "#111827", border: "1px solid #374151", borderRadius: "6px", fontSize: "12px" }}
              labelStyle={{ color: "#9ca3af" }}
            />
            <Line type="monotone" dataKey="latência" stroke="#22c55e" strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function MetricBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-gray-950/50 p-3 text-center">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-0.5 font-mono text-sm font-semibold text-gray-200">{value}</div>
    </div>
  )
}
