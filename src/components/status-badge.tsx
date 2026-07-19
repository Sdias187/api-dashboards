import type { HealthStatus } from "../types"

const statusConfig: Record<HealthStatus, { label: string; dot: string; bg: string }> = {
  healthy: { label: "No ar", dot: "bg-green-500", bg: "bg-green-500/10" },
  unstable: { label: "Instável", dot: "bg-yellow-500", bg: "bg-yellow-500/10" },
  down: { label: "Fora do ar", dot: "bg-red-500", bg: "bg-red-500/10" },
}

export function StatusBadge({ status }: { status: HealthStatus }) {
  const cfg = statusConfig[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.bg} ${cfg.dot.replace("bg-", "text-")}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  )
}
