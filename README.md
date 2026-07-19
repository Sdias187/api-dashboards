# API Dashboards

Painel automático para monitoria de APIs. Cadastre uma API e o sistema gera automaticamente dashboards de health check, performance, tráfego e erros com dados simulados realistas.

## Funcionalidades

- **Cadastro de API** — formulário para registrar nome, URL e descrição
- **Health Check** — status, latência, uptime 24h e gráfico de latência ao longo do tempo
- **Endpoints Monitorados** — tabela com método, caminho, taxa de erro, latência média e volume por endpoint
- **Tráfego e Uso** — volume de requisições (gráfico de área), distribuição por status code (pizza) e detecção de picos
- **Performance** — percentis P50, P95, P99, throughput e variação vs baseline
- **Erros e Alertas** — logs de erros, categorias (timeout, 5xx, conexão recusada) e thresholds visuais (verde/amarelo/vermelho)
- **Refresh automático** a cada 30 segundos
- **Seções colapsáveis** na página de detalhes
- **Filtro de período** (1h, 6h, 24h, 7d)
- **Indicador visual** de APIs com problema (cards destacados em vermelho/amarelo)

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Recharts
- React Router v6

## Como usar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Build

```bash
npm run build
```

Gera os arquivos otimizados em `dist/`.

## Estrutura do projeto

```
src/
├── types/index.ts           # Definições TypeScript
├── mocks/api-generator.ts   # Gerador de dados mockados realistas
├── context/api-context.tsx  # Estado global das APIs
├── components/              # Componentes reutilizáveis
│   ├── layout.tsx           # Layout com header
│   ├── register-form.tsx    # Formulário de cadastro
│   ├── status-badge.tsx     # Badge de status (no ar/instável/fora do ar)
│   ├── api-card.tsx         # Card de resumo na página inicial
│   ├── health-card.tsx      # Dashboard de health check
│   ├── endpoints-table.tsx  # Tabela de endpoints
│   ├── traffic-chart.tsx     # Gráficos de tráfego
│   ├── performance-card.tsx # Métricas de performance
│   ├── errors-card.tsx      # Tabela de erros e alertas
│   └── period-filter.tsx    # Filtro de período
├── pages/
│   ├── home.tsx             # Página inicial com grid de APIs
│   └── api-details.tsx      # Página de detalhes da API
├── App.tsx                  # Configuração de rotas
└── main.tsx                 # Entry point
```
