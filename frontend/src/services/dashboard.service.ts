import type { DashboardMetrics } from '../types/dashboard'
import { apiRequest } from './api'

export function getDashboard() {
  return apiRequest<DashboardMetrics>('/dashboard')
}
