export type BetResult = 'PENDING' | 'GREEN' | 'RED' | 'HALF_GREEN' | 'HALF_RED' | 'VOID'

export type BetType = 'SIMPLE' | 'MULTIPLE'

export interface Bet {
  id: string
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
  profitLoss: number | null
}

export interface BetsResponse {
  bets: Bet[]
}
