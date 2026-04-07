---
category: monitoring
description: Observability, logging, alerting, and error tracking
count: 8
---

# Monitoring Skills

- name: error-tracking
  display: Error Tracking
  description: Set up error tracking with Sentry, Bugsnag, or similar
  category: monitoring
  stacks: [all]
  stages: [ship, maintain]
  complexity: beginner
  tags: [monitoring, errors, sentry]
  solves: Production errors go unnoticed until users report them
  evidence_signals: [production app without error tracking, no sentry/bugsnag config]
  anti_signals: [sentry.io configured, bugsnag setup, error reporting service active]

- name: structured-logging
  display: Structured Logging
  description: Implement structured JSON logging with correlation IDs
  category: monitoring
  stacks: [all]
  stages: [build, ship]
  complexity: intermediate
  tags: [monitoring, logging, observability]
  solves: Console.log debugging in production, unstructured log chaos
  evidence_signals: [console.log in production code, no logging library, no log format]
  anti_signals: [winston/pino/structlog configured, JSON log format, correlation IDs]

- name: apm-setup
  display: Application Performance Monitoring
  description: Track request latency, throughput, and bottlenecks
  category: monitoring
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [monitoring, performance, apm]
  solves: No visibility into application performance in production
  evidence_signals: [production app without APM, no performance monitoring]
  anti_signals: [datadog/newrelic/grafana configured, APM agent installed]

- name: uptime-monitoring
  display: Uptime Monitoring
  description: Monitor endpoint availability and get alerts on downtime
  category: monitoring
  stacks: [all]
  stages: [ship, maintain]
  complexity: beginner
  tags: [monitoring, uptime, alerts]
  solves: Site goes down and nobody knows until users complain
  evidence_signals: [public-facing app, no uptime monitoring, no status page]
  anti_signals: [uptimerobot/pingdom configured, status page exists]

- name: alerting-setup
  display: Alerting Rules
  description: Configure alerts for error rate spikes, latency, and resource usage
  category: monitoring
  stacks: [all]
  stages: [ship, maintain]
  complexity: intermediate
  tags: [monitoring, alerts, pagerduty]
  solves: Issues detected only when they become outages
  evidence_signals: [monitoring without alerts, no pagerduty/opsgenie, no alert rules]
  anti_signals: [alert rules configured, pagerduty integration, slack alerts]

- name: log-aggregation
  display: Log Aggregation
  description: Centralize logs from multiple services into a searchable platform
  category: monitoring
  stacks: [all]
  stages: [maintain]
  complexity: advanced
  tags: [monitoring, logging, elk, loki]
  solves: Debugging requires SSH into each server to read logs
  evidence_signals: [multiple services, no centralized logging, manual log reading]
  anti_signals: [ELK stack, Grafana Loki, Datadog logs configured]

- name: custom-metrics
  display: Custom Business Metrics
  description: Track domain-specific metrics beyond standard APM
  category: monitoring
  stacks: [all]
  stages: [maintain]
  complexity: intermediate
  tags: [monitoring, metrics, business]
  solves: Technical metrics are healthy but business metrics are unknown
  evidence_signals: [business logic without metrics, no custom dashboards]
  anti_signals: [custom prometheus metrics, business dashboards, metric events]

- name: distributed-tracing
  display: Distributed Tracing
  description: Trace requests across microservices with OpenTelemetry
  category: monitoring
  stacks: [all]
  stages: [maintain]
  complexity: advanced
  tags: [monitoring, tracing, opentelemetry]
  solves: Can't trace a request through multiple services
  evidence_signals: [microservices architecture, no tracing, no trace IDs in logs]
  anti_signals: [opentelemetry configured, jaeger/zipkin setup, trace IDs in headers]
