import type { Bet, BetsResponse, BetResult, BetType } from '../types/bet'
import { apiRequest } from './api'
import { getToken } from './auth.service'

export interface CreateBetInput {
  event: string
  selection: string
  market: string
  sport: string
  odds: number
  stake: number
  bookmaker: string
  type: BetType
  eventDate: string
  result: BetResult
}

function authHeaders() {
  const token = getToken()

  return {
    Authorization: `Bearer ${token}`,
  }
}

export function getBets() {
  return apiRequest<BetsResponse>('/bets')
}

export function createBet(data: CreateBetInput) {
  return apiRequest<Bet>('/bets', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  })
}

export function updateBetResult(id: string, result: BetResult) {
  return apiRequest<Bet>(`/bets/${id}/result`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify({ result }),
  })
}

export interface CsvImportError {
  row: number
  message: string
}

export interface CsvImportResponse {
  totalRows: number
  imported: number
  failed: number
  errors: CsvImportError[]
}

export function importBetsCsv(file: File) {
  const formData = new FormData()
  formData.append('file', file)

  return apiRequest<CsvImportResponse>('/bets/import', {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  })
}
