import type { Period } from "../types"

const periods: { label: string; value: Period["value"] }[] = [
  { label: "1h", value: "1h" },
  { label: "6h", value: "6h" },
  { label: "24h", value: "24h" },
  { label: "7d", value: "7d" },
]

export function PeriodFilter({ selected, onChange }: { selected: Period["value"]; onChange: (p: Period["value"]) => void }) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-gray-800 bg-gray-900 p-1">
      {periods.map((p) => (
        <button
          key={p.value}
          onClick={() => onChange(p.value)}
          className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
            selected === p.value ? "bg-emerald-600/20 text-emerald-400" : "text-gray-500 hover:text-gray-300"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}
