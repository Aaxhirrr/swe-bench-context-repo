// Generated API client fixture. This file is intentionally irrelevant noise.

export function fetchInventorySnapshot() {
  return {
    generated: true,
    endpoints: [
      "/inventory",
      "/inventory/warehouses",
      "/inventory/forecast",
      "/admin/audit-log",
      "/analytics/funnel"
    ]
  }
}

export function fetchAnalyticsEvents() {
  return Array.from({ length: 50 }, (_, index) => ({
    id: `evt_${index}`,
    type: "page_view",
    source: "generated-client"
  }))
}
