// Sample system model for the console pages.
//
// The app itself is a static Vite frontend, so it has no direct access to the
// Docker daemon. The console pages render a representative snapshot of the
// project's Compose stack from the data below. To make them live, replace these
// exports with API calls to a system agent that talks to the Docker socket.

export const project = {
  name: "webapp-builder",
  composeProject: "webapp-builder",
  environment: "development",
  network: "webapp-builder_default",
  version: "v2.14.0",
  lastDeployedAt: "2026-12-23T11:48:00",
  memoryLimitMb: 4096,
};

export const services = [
  {
    id: "web",
    name: "web",
    container: "webapp-builder-web-1",
    image: "node:22-alpine",
    role: "Vite dev server",
    status: "running",
    health: "healthy",
    ports: "3000 → 8080",
    ip: "172.20.0.2",
    cpu: 6.4,
    memory: 214,
    uptime: "3h 12m",
    restarts: 0,
    responseMs: 42,
    endpoint: "/",
  },
  {
    id: "api",
    name: "api",
    container: "webapp-builder-api-1",
    image: "node:22-alpine",
    role: "REST API",
    status: "running",
    health: "healthy",
    ports: "8000 → 8000",
    ip: "172.20.0.3",
    cpu: 12.8,
    memory: 348,
    uptime: "3h 12m",
    restarts: 1,
    responseMs: 68,
    endpoint: "/health",
  },
  {
    id: "worker",
    name: "worker",
    container: "webapp-builder-worker-1",
    image: "node:22-alpine",
    role: "Background jobs",
    status: "running",
    health: "healthy",
    ports: "—",
    ip: "172.20.0.4",
    cpu: 4.2,
    memory: 156,
    uptime: "2h 47m",
    restarts: 0,
    responseMs: 96,
    endpoint: "/health",
  },
  {
    id: "db",
    name: "db",
    container: "webapp-builder-db-1",
    image: "postgres:16-alpine",
    role: "Primary database",
    status: "running",
    health: "healthy",
    ports: "5432",
    ip: "172.20.0.5",
    cpu: 3.1,
    memory: 512,
    uptime: "3h 12m",
    restarts: 0,
    responseMs: 9,
    endpoint: "pg_isready",
  },
  {
    id: "cache",
    name: "cache",
    container: "webapp-builder-cache-1",
    image: "redis:7-alpine",
    role: "Session cache",
    status: "running",
    health: "healthy",
    ports: "6379",
    ip: "172.20.0.6",
    cpu: 1.2,
    memory: 68,
    uptime: "3h 12m",
    restarts: 0,
    responseMs: 4,
    endpoint: "redis-cli ping",
  },
  {
    id: "docs",
    name: "docs",
    container: "webapp-builder-docs-1",
    image: "nginx:1.27-alpine",
    role: "Static docs site",
    status: "stopped",
    health: "none",
    ports: "8081 → 80",
    ip: "172.20.0.7",
    cpu: 0,
    memory: 0,
    uptime: "—",
    restarts: 0,
    responseMs: null,
    endpoint: "/",
  },
];

const series = (base, jitter, length = 24) =>
  Array.from({ length }, (_, i) => Math.max(1, Math.round(base + Math.sin(i / 2.1) * jitter + ((i * 7) % 5) * (jitter / 4))));

export const healthHistory = {
  web: series(44, 9),
  api: series(68, 14),
  worker: series(96, 22),
  db: series(9, 3),
  cache: series(4, 2),
};

export const deployments = [
  { id: "dpl_1042", version: "v2.14.0", commit: "a91c4f2", environment: "production", status: "success", duration: "2m 14s", startedAt: "2026-12-23T11:48:00", actor: "Ayesha R.", trigger: "push to main" },
  { id: "dpl_1041", version: "v2.13.3", commit: "7de2b10", environment: "staging", status: "success", duration: "1m 58s", startedAt: "2026-12-23T09:12:00", actor: "Rafiq H.", trigger: "pull request #212" },
  { id: "dpl_1040", version: "v2.13.2", commit: "4c19aa7", environment: "production", status: "failed", duration: "0m 41s", startedAt: "2026-12-22T18:03:00", actor: "CI bot", trigger: "push to main" },
  { id: "dpl_1039", version: "v2.13.2", commit: "4c19aa7", environment: "production", status: "success", duration: "2m 02s", startedAt: "2026-12-22T18:21:00", actor: "CI bot", trigger: "retry" },
  { id: "dpl_1038", version: "v2.13.1", commit: "91b7c3e", environment: "production", status: "rolled_back", duration: "2m 31s", startedAt: "2026-12-22T14:40:00", actor: "Ayesha R.", trigger: "manual" },
  { id: "dpl_1037", version: "v2.13.1", commit: "91b7c3e", environment: "staging", status: "success", duration: "2m 09s", startedAt: "2026-12-22T13:05:00", actor: "Mehedi K.", trigger: "push to main" },
  { id: "dpl_1036", version: "v2.13.0", commit: "b0e4d92", environment: "production", status: "success", duration: "2m 44s", startedAt: "2026-12-21T17:22:00", actor: "Ayesha R.", trigger: "push to main" },
  { id: "dpl_1035", version: "v2.12.9", commit: "5fa1e60", environment: "staging", status: "failed", duration: "0m 38s", startedAt: "2026-12-21T10:14:00", actor: "Mehedi K.", trigger: "pull request #209" },
];

export const builds = [
  {
    id: "bld_482",
    service: "web",
    image: "webapp-builder-web:2.14.0",
    status: "success",
    duration: "1m 42s",
    finishedAt: "2026-12-23T11:46:00",
    log: [
      "#1 [internal] load build definition from Dockerfile",
      "#1 transferring dockerfile: 812B done",
      "#4 [stage 1/4] FROM node:22-alpine",
      "#5 [stage 2/4] RUN npm ci --omit=dev",
      "#5 added 412 packages in 38s",
      "#6 [stage 3/4] COPY . .",
      "#7 [stage 4/4] RUN npm run build",
      "#7 vite v5.0.2 building for production...",
      "#7 ✓ 1842 modules transformed in 31.4s",
      "#8 exporting layers 12.1s done",
      "#8 writing image sha256:8f21c4a9 done",
    ],
  },
  {
    id: "bld_481",
    service: "api",
    image: "webapp-builder-api:2.14.0",
    status: "success",
    duration: "0m 58s",
    finishedAt: "2026-12-23T11:47:00",
    log: [
      "#1 [internal] load build definition from Dockerfile.api",
      "#3 [stage 1/3] FROM node:22-alpine",
      "#4 [stage 2/3] RUN npm ci --omit=dev",
      "#4 added 187 packages in 21s",
      "#5 [stage 3/3] COPY dist ./dist",
      "#6 exporting layers 6.4s done",
      "#6 writing image sha256:41bd9e07 done",
    ],
  },
  {
    id: "bld_480",
    service: "worker",
    image: "webapp-builder-worker:2.14.0",
    status: "success",
    duration: "1m 06s",
    finishedAt: "2026-12-23T11:47:00",
    log: [
      "#1 [internal] load build definition from Dockerfile.worker",
      "#4 [stage 2/3] RUN npm ci --omit=dev",
      "#4 added 203 packages in 24s",
      "#5 [stage 3/3] COPY . .",
      "#6 exporting layers 7.1s done",
      "#6 writing image sha256:c7e0b413 done",
    ],
  },
  {
    id: "bld_479",
    service: "web",
    image: "webapp-builder-web:2.13.3",
    status: "failed",
    duration: "0m 24s",
    finishedAt: "2026-12-23T09:09:00",
    log: [
      "#1 [internal] load build definition from Dockerfile",
      "#5 [stage 2/4] RUN npm ci --omit=dev",
      "#6 [stage 3/4] COPY . .",
      "#7 [stage 4/4] RUN npm run build",
      "#7 error during build:",
      '#7 Rollup failed to resolve import "react-router-dom" from "src/App.jsx"',
      "#7 ERROR: process \"/bin/sh -c npm run build\" did not complete successfully: exit code 1",
    ],
  },
  {
    id: "bld_478",
    service: "db",
    image: "postgres:16-alpine",
    status: "success",
    duration: "0m 12s",
    finishedAt: "2026-12-22T18:19:00",
    log: [
      "#1 [internal] load build definition from Dockerfile.db",
      "#2 FROM postgres:16-alpine",
      "#3 COPY init.sql /docker-entrypoint-initdb.d/",
      "#4 exporting layers 1.8s done",
    ],
  },
  {
    id: "bld_477",
    service: "cache",
    image: "redis:7-alpine",
    status: "success",
    duration: "0m 08s",
    finishedAt: "2026-12-22T18:19:00",
    log: [
      "#1 [internal] load build definition from Dockerfile.cache",
      "#2 FROM redis:7-alpine",
      "#3 COPY redis.conf /usr/local/etc/redis/redis.conf",
      "#4 exporting layers 0.9s done",
    ],
  },
];

export const volumes = [
  { name: "webapp-builder_pgdata", driver: "local", size: 1240, attachedTo: "db", status: "in use", created: "2026-10-02", mountpoint: "/var/lib/postgresql/data" },
  { name: "webapp-builder_redisdata", driver: "local", size: 86, attachedTo: "cache", status: "in use", created: "2026-10-02", mountpoint: "/data" },
  { name: "webapp-builder_node_modules", driver: "local", size: 512, attachedTo: "web", status: "in use", created: "2026-10-02", mountpoint: "/app/node_modules" },
  { name: "webapp-builder_uploads", driver: "local", size: 318, attachedTo: null, status: "unused", created: "2026-11-08", mountpoint: "/app/uploads" },
  { name: "webapp-builder_build_cache", driver: "local", size: 2048, attachedTo: null, status: "unused", created: "2026-11-19", mountpoint: "/root/.cache" },
];

export const envVars = [
  { key: "NODE_ENV", value: "development", service: "all", secret: false },
  { key: "VITE_API_URL", value: "http://api:8000", service: "web", secret: false },
  { key: "PREVIEW_PORT", value: "3000", service: "web", secret: false },
  { key: "DATABASE_URL", value: "postgres://app:9f2c71@db:5432/app", service: "api", secret: true },
  { key: "REDIS_URL", value: "redis://cache:6379", service: "api", secret: false },
  { key: "SESSION_SECRET", value: "sess_51H8xQ2eZ7c9a4f21", service: "api", secret: true },
  { key: "SMTP_HOST", value: "smtp.postmarkapp.com", service: "worker", secret: false },
  { key: "LOG_LEVEL", value: "info", service: "all", secret: false },
];

export const secrets = [
  { name: "STRIPE_SECRET_KEY", provider: "Stripe", usedBy: "api", masked: "sk_live_••••••••4f21", value: "sk_live_51H8xQ2eZ7c9a4f21", updated: "2026-12-18", status: "active" },
  { name: "OPENAI_API_KEY", provider: "OpenAI", usedBy: "worker", masked: "sk-proj-••••••7c9a", value: "sk-proj-Qk2mZ8xR4t7c9a", updated: "2026-12-11", status: "active" },
  { name: "SMTP_PASSWORD", provider: "Postmark", usedBy: "worker", masked: "pm_••••••2b8d", value: "pm_smtp_9d41c2b8d", updated: "2026-11-29", status: "active" },
  { name: "GITHUB_TOKEN", provider: "GitHub", usedBy: "web", masked: "ghp_••••••2b8d", value: "ghp_7Kd2mZ8xR4t2b8d", updated: "2026-11-02", status: "active" },
  { name: "SENTRY_DSN", provider: "Sentry", usedBy: "web", masked: "https://••••@o45.ingest", value: "https://8f2c@o45.ingest.sentry.io/6104", updated: "2026-10-21", status: "expiring" },
];

export const logTemplates = {
  web: [
    { level: "info", message: "GET / 200 14ms" },
    { level: "info", message: "vite v5.0.2 dev server ready in 412ms" },
    { level: "info", message: "hmr update /src/pages/Index.jsx" },
    { level: "warn", message: "[vite] optimized dependencies changed, reloading" },
    { level: "info", message: "GET /src/components/Canvas.jsx 304 2ms" },
    { level: "error", message: 'Failed to resolve import "@/utils/missing" from src/pages/Index.jsx' },
  ],
  api: [
    { level: "info", message: "GET /api/projects 200 23ms" },
    { level: "info", message: "POST /api/projects 201 41ms" },
    { level: "warn", message: "rate limit near threshold for 172.20.0.1 (48/50)" },
    { level: "error", message: "Unhandled rejection: connection terminated unexpectedly" },
    { level: "info", message: "GET /health 200 2ms" },
    { level: "info", message: "opened pool connection (idle=3)" },
  ],
  worker: [
    { level: "info", message: "job build:481 started" },
    { level: "info", message: "job build:481 finished in 1m 06s" },
    { level: "warn", message: "retrying job mailer:118 (attempt 2/5)" },
    { level: "info", message: "queue drained (0 pending)" },
    { level: "error", message: "job cleanup:97 failed: ENOENT /app/tmp/cache" },
    { level: "info", message: "heartbeat ok" },
  ],
  db: [
    { level: "info", message: "checkpoint complete: wrote 214 buffers" },
    { level: "info", message: "connection authorized: user=app database=app" },
    { level: "warn", message: 'temporary file: path "base/pgsql_tmp" size 18432' },
    { level: "info", message: 'automatic vacuum of table "app.public.projects"' },
    { level: "error", message: 'FATAL: password authentication failed for user "app"' },
    { level: "info", message: "database system is ready to accept connections" },
  ],
  cache: [
    { level: "info", message: "Background saving started by pid 42" },
    { level: "info", message: "DB saved on disk" },
    { level: "info", message: "10 changes in 300 seconds. Saving..." },
    { level: "warn", message: "used_memory above 60% of maxmemory" },
    { level: "info", message: "Accepted 172.20.0.3:52140" },
    { level: "error", message: "MISCONF Redis is configured to save RDB snapshots" },
  ],
};

export const initialLogs = (serviceId, count = 30) => {
  const templates = logTemplates[serviceId] || [];
  if (!templates.length) return [];
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const template = templates[(i * 7) % templates.length];
    return {
      id: `${serviceId}-${i}`,
      at: new Date(now - (count - i) * 1500),
      level: template.level,
      message: template.message,
    };
  });
};

export const randomLogLine = (serviceId, seq) => {
  const templates = logTemplates[serviceId] || [];
  if (!templates.length) return null;
  const template = templates[Math.floor(Math.random() * templates.length)];
  return {
    id: `${serviceId}-live-${seq}`,
    at: new Date(),
    level: template.level,
    message: template.message,
  };
};

export const networkNodes = [
  { id: "internet", label: "Internet", detail: "Ingress :3000", kind: "external", status: "up", x: 24, y: 16, ip: "—" },
  { id: "web", label: "web", detail: "Vite :8080", kind: "service", status: "up", x: 24, y: 180, ip: "172.20.0.2" },
  { id: "api", label: "api", detail: "REST :8000", kind: "service", status: "up", x: 268, y: 96, ip: "172.20.0.3" },
  { id: "worker", label: "worker", detail: "Background jobs", kind: "service", status: "up", x: 268, y: 264, ip: "172.20.0.4" },
  { id: "cache", label: "cache", detail: "Redis :6379", kind: "service", status: "up", x: 512, y: 16, ip: "172.20.0.6" },
  { id: "db", label: "db", detail: "Postgres :5432", kind: "service", status: "up", x: 512, y: 180, ip: "172.20.0.5" },
  { id: "docs", label: "docs", detail: "nginx :80", kind: "service", status: "stopped", x: 512, y: 264, ip: "172.20.0.7" },
];

export const networkEdges = [
  { from: "internet", to: "web", label: "HTTPS :3000", traffic: "128 kb/s" },
  { from: "web", to: "api", label: "HTTP /api", traffic: "46 kb/s" },
  { from: "api", to: "db", label: "TCP :5432", traffic: "22 kb/s" },
  { from: "api", to: "cache", label: "TCP :6379", traffic: "9 kb/s" },
  { from: "worker", to: "db", label: "TCP :5432", traffic: "12 kb/s" },
  { from: "worker", to: "cache", label: "TCP :6379", traffic: "4 kb/s" },
  { from: "api", to: "internet", label: "HTTPS outbound", traffic: "3 kb/s" },
];
