export type HealthStatus = "healthy" | "unstable" | "down"

export interface ApiRegistration {
  id: string
  name: string
  baseUrl: string
  description: string
  createdAt: string
}

export interface HealthData {
  status: HealthStatus
  lastStatusCode: number
  lastResponseTime: number
  uptimePercentage: number
  latencyHistory: { time: string; value: number }[]
}

export interface EndpointMetric {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  path: string
  errorRate: number
  avgResponseTime: number
  callCount: number
}

export interface TrafficPoint {
  time: string
  requests: number
}

export interface TrafficData {
  volumeHistory: TrafficPoint[]
  statusDistribution: { name: string; value: number; color: string }[]
  peaks: { time: string; requests: number }[]
}

export interface PerformanceData {
  p50: number
  p95: number
  p99: number
  throughput: number
  baselineChange: number
}

export interface ErrorLog {
  timestamp: string
  endpoint: string
  status: number
  message: string
}

export interface ErrorData {
  logs: ErrorLog[]
  byCategory: { category: string; count: number; color: string }[]
  thresholds: {
    errorRate: { value: number; status: "ok" | "warn" | "critical" }
    latency: { value: number; status: "ok" | "warn" | "critical" }
    uptime: { value: number; status: "ok" | "warn" | "critical" }
  }
}

export interface Period {
  label: string
  value: "1h" | "6h" | "24h" | "7d"
}

export interface ApiDashboard {
  api: ApiRegistration
  health: HealthData
  endpoints: EndpointMetric[]
  traffic: TrafficData
  performance: PerformanceData
  errors: ErrorData
}
