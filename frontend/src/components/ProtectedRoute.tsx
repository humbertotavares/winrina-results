import type { ReactNode } from 'react'
import { Navigate } from 'react-router'

import { getToken } from '../services/auth.service'

interface ProtectedRouteProps {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  if (!getToken()) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
