export function dashboardSummary(metrics) {
  return {
    activeUsers: metrics.activeUsers ?? 0,
    openOrders: metrics.openOrders ?? 0,
    supportTickets: metrics.supportTickets ?? 0
  }
}
