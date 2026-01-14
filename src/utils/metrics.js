'use strict';

const metrics = {
  http_requests_total: 0,
  webhook_requests_total: 0,

  latency_ms_sum: 0,
  latency_ms_count: 0,
};

function recordRequest(latencyMs) {
  metrics.http_requests_total += 1;
  metrics.latency_ms_sum += latencyMs;
  metrics.latency_ms_count += 1;
}

function recordWebhook() {
  metrics.webhook_requests_total += 1;
}

function renderMetrics() {
  const avgLatency =
    metrics.latency_ms_count === 0
      ? 0
      : metrics.latency_ms_sum / metrics.latency_ms_count;

  return `
# HELP http_requests_total Total HTTP requests
# TYPE http_requests_total counter
http_requests_total ${metrics.http_requests_total}

# HELP webhook_requests_total Total webhook requests
# TYPE webhook_requests_total counter
webhook_requests_total ${metrics.webhook_requests_total}

# HELP http_request_latency_ms Average HTTP request latency
# TYPE http_request_latency_ms gauge
http_request_latency_ms ${avgLatency.toFixed(2)}
`.trim();
}

module.exports = {
  recordRequest,
  recordWebhook,
  renderMetrics,
};
