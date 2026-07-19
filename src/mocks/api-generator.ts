import type {
  ApiDashboard,
  ApiRegistration,
  HealthData,
  HealthStatus,
  EndpointMetric,
  TrafficData,
  PerformanceData,
  ErrorData,
  ErrorLog,
} from "../types"

let idCounter = 0

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomBetween(min: number, max: number): number {
  return Math.round(Math.random() * (max - min) + min)
}

function randomFloat(min: number, max: number, decimals = 1): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals))
}

function timeAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString()
}

function generateLatencyHistory(): { time: string; value: number }[] {
  const points: { time: string; value: number }[] = []
  for (let i = 24 * 4 - 1; i >= 0; i--) {
    const minutes = i * 15
    const baseLatency = randomBetween(80, 200)
    const spike = Math.random() < 0.08 ? randomBetween(500, 2000) : 0
    points.push({
      time: timeAgo(minutes),
      value: baseLatency + spike,
    })
  }
  return points
}

function generateHealth(): HealthData {
  const statuses: HealthStatus[] = ["healthy", "healthy", "healthy", "unstable", "down"]
  const status = pick(statuses)
  const baseUptime = status === "healthy" ? randomFloat(99, 100, 2) : status === "unstable" ? randomFloat(95, 98.9, 2) : randomFloat(70, 89, 2)

  return {
    status,
    lastStatusCode: pick([200, 200, 200, 200, 201, 304, 401, 500, 503]),
    lastResponseTime: randomBetween(45, 650),
    uptimePercentage: baseUptime,
    latencyHistory: generateLatencyHistory(),
  }
}

function generateEndpoints(): EndpointMetric[] {
  const paths = ["/api/users", "/api/products", "/api/orders", "/api/auth/login", "/api/auth/refresh", "/api/health", "/api/metrics", "/api/webhooks"]
  const methods: EndpointMetric["method"][] = ["GET", "POST", "PUT", "DELETE", "PATCH"]

  return paths.map((path) => ({
    method: pick(methods),
    path,
    errorRate: randomFloat(0, Math.random() < 0.7 ? 5 : 15, 1),
    avgResponseTime: randomBetween(60, 450),
    callCount: randomBetween(100, 50000),
  }))
}

function generateTraffic(): TrafficData {
  const points: { time: string; requests: number }[] = []
  for (let i = 23; i >= 0; i--) {
    const base = randomBetween(300, 1200)
    const peak = Math.random() < 0.1 ? randomBetween(2000, 5000) : 0
    points.push({
      time: timeAgo(i * 60),
      requests: base + peak,
    })
  }

  return {
    volumeHistory: points,
    statusDistribution: [
      { name: "2xx", value: randomBetween(7500, 9500), color: "#22c55e" },
      { name: "3xx", value: randomBetween(200, 600), color: "#3b82f6" },
      { name: "4xx", value: randomBetween(300, 800), color: "#eab308" },
      { name: "5xx", value: randomBetween(50, 200), color: "#ef4444" },
    ],
    peaks: [
      { time: timeAgo(randomBetween(60, 1440)), requests: randomBetween(2000, 5000) },
      { time: timeAgo(randomBetween(60, 1440)), requests: randomBetween(2000, 5000) },
    ],
  }
}

function generatePerformance(): PerformanceData {
  const baseP50 = randomBetween(80, 180)
  const baseP95 = Math.round(baseP50 * randomFloat(1.5, 2.5))
  const baseP99 = Math.round(baseP50 * randomFloat(3, 5))

  return {
    p50: baseP50,
    p95: baseP95,
    p99: baseP99,
    throughput: randomFloat(50, 400, 1),
    baselineChange: randomFloat(-15, 25, 1),
  }
}

function generateErrors(): ErrorData {
  const endpoints = ["/api/users", "/api/products", "/api/orders", "/api/auth/login", "/api/webhooks"]
  const messages = [
    "Connection timeout",
    "Internal server error",
    "Database connection failed",
    "Rate limit exceeded",
    "Service unavailable",
    "DNS resolution failed",
    "SSL handshake failed",
  ]

  const logCount = randomBetween(3, 10)
  const logs: ErrorLog[] = Array.from({ length: logCount }, (_, i) => ({
    timestamp: timeAgo(i * randomBetween(5, 120) + 1),
    endpoint: pick(endpoints),
    status: pick([500, 502, 503, 504, 408, 429]),
    message: pick(messages),
  })).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  const errorCount = logs.length
  const totalCalls = randomBetween(8000, 12000)
  const errorRate = parseFloat(((errorCount / totalCalls) * 100).toFixed(1))

  return {
    logs,
    byCategory: [
      { category: "Timeout", count: randomBetween(1, 4), color: "#f97316" },
      { category: "5xx", count: randomBetween(1, 5), color: "#ef4444" },
      { category: "Conexão Recusada", count: randomBetween(0, 2), color: "#dc2626" },
      { category: "Rate Limit", count: randomBetween(0, 3), color: "#eab308" },
    ],
    thresholds: {
      errorRate: {
        value: errorRate,
        status: errorRate < 1 ? "ok" : errorRate < 5 ? "warn" : "critical",
      },
      latency: {
        value: randomBetween(40, 60),
        status: Math.random() < 0.6 ? "ok" : Math.random() < 0.85 ? "warn" : "critical",
      },
      uptime: {
        value: randomFloat(95, 100, 2),
        status: Math.random() < 0.7 ? "ok" : Math.random() < 0.9 ? "warn" : "critical",
      },
    },
  }
}

export function generateApiDashboard(name: string, baseUrl: string, description: string): ApiDashboard {
  idCounter++
  const api: ApiRegistration = {
    id: `api-${idCounter}-${Date.now()}`,
    name,
    baseUrl,
    description,
    createdAt: new Date().toISOString(),
  }

  return {
    api,
    health: generateHealth(),
    endpoints: generateEndpoints(),
    traffic: generateTraffic(),
    performance: generatePerformance(),
    errors: generateErrors(),
  }
}

export function refreshDashboardData(dashboard: ApiDashboard): ApiDashboard {
  return {
    ...dashboard,
    health: generateHealth(),
    endpoints: generateEndpoints(),
    traffic: generateTraffic(),
    performance: generatePerformance(),
    errors: generateErrors(),
  }
}
