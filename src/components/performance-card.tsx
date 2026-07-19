import type { PerformanceData } from "../types"

export function PerformanceCard({ data }: { data: PerformanceData }) {
  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900 p-5">
      <h3 className="mb-4 font-semibold text-gray-200">Performance</h3>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <PercentileBox label="P50" value={data.p50} />
        <PercentileBox label="P95" value={data.p95} />
        <PercentileBox label="P99" value={data.p99} />
        <PercentileBox label="Throughput" value={data.throughput} unit="req/s" />
      </div>
      <div className="rounded-md bg-gray-950/50 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">Variação vs Baseline</span>
          <span
            className={`font-mono text-sm font-semibold ${
              data.baselineChange > 10 ? "text-red-400" : data.baselineChange > 5 ? "text-yellow-400" : "text-green-400"
            }`}
          >
            {data.baselineChange > 0 ? "+" : ""}
            {data.baselineChange}%
          </span>
        </div>
        <div className="mt-2 h-2 w-full rounded-full bg-gray-800">
          <div
            className={`h-2 rounded-full transition-all ${
              data.baselineChange > 10 ? "bg-red-500" : data.baselineChange > 5 ? "bg-yellow-500" : "bg-green-500"
            }`}
            style={{ width: `${Math.min(Math.abs(data.baselineChange) * 3, 100)}%` }}
          />
        </div>
      </div>
    </div>
  )
}

function PercentileBox({ label, value, unit = "ms" }: { label: string; value: number; unit?: string }) {
  return (
    <div className="rounded-md bg-gray-950/50 p-3 text-center">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-0.5 font-mono text-lg font-bold text-gray-200">
        {value}
        <span className="text-xs text-gray-500"> {unit}</span>
      </div>
    </div>
  )
}
