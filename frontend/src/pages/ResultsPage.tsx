import { useEffect, useState } from 'react'

import { getBets } from '../services/bets.service'
import { getDashboard } from '../services/dashboard.service'
import type { Bet, BetResult } from '../types/bet'
import type { DashboardMetrics } from '../types/dashboard'

import './ResultsPage.css'

type PageStatus = 'loading' | 'success' | 'error'

function formatNumber(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 2,
  }).format(value)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(value))
}

function formatResult(result: BetResult) {
  const labels: Record<BetResult, string> = {
    PENDING: 'Pendente',
    GREEN: 'Green',
    RED: 'Red',
    HALF_GREEN: 'Half Green',
    HALF_RED: 'Half Red',
    VOID: 'Void',
  }

  return labels[result]
}

export function ResultsPage() {
  const [status, setStatus] = useState<PageStatus>('loading')
  const [dashboard, setDashboard] = useState<DashboardMetrics | null>(null)
  const [bets, setBets] = useState<Bet[]>([])

  useEffect(() => {
    async function loadData() {
      try {
        const [dashboardData, betsData] = await Promise.all([getDashboard(), getBets()])

        setDashboard(dashboardData)
        setBets(betsData.bets)
        setStatus('success')
      } catch {
        setStatus('error')
      }
    }

    void loadData()
  }, [])

  if (status === 'loading') {
    return <main className="page-state">Carregando resultados...</main>
  }

  if (status === 'error' || !dashboard) {
    return <main className="page-state">Não foi possível carregar os resultados.</main>
  }

  return (
    <main className="results-page">
      <header className="results-header">
        <p className="eyebrow">WINRINA LAB</p>
        <h1>Resultados</h1>
        <p>Histórico público e indicadores de desempenho.</p>
      </header>

      <section className="metrics-grid" aria-label="Indicadores de desempenho">
        <article className="metric-card">
          <span>P/L</span>
          <strong>{formatNumber(dashboard.profitLoss)}u</strong>
        </article>

        <article className="metric-card">
          <span>ROI</span>
          <strong>{formatNumber(dashboard.roi)}%</strong>
        </article>

        <article className="metric-card">
          <span>Progressão</span>
          <strong>{formatNumber(dashboard.progression)}%</strong>
        </article>

        <article className="metric-card">
          <span>Win rate</span>
          <strong>{formatNumber(dashboard.winRate)}%</strong>
        </article>

        <article className="metric-card">
          <span>Odd média</span>
          <strong>{formatNumber(dashboard.averageOdds)}</strong>
        </article>

        <article className="metric-card">
          <span>Apostas</span>
          <strong>{dashboard.totalBets}</strong>
        </article>
      </section>

      <section className="history-section">
        <div>
          <p className="eyebrow">HISTÓRICO</p>
          <h2>Apostas</h2>
        </div>

        {bets.length === 0 ? (
          <p className="empty-state">Nenhuma aposta registrada.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Evento</th>
                  <th>Seleção</th>
                  <th>Mercado</th>
                  <th>Odd</th>
                  <th>Stake</th>
                  <th>Resultado</th>
                  <th>P/L</th>
                  <th>Data</th>
                </tr>
              </thead>

              <tbody>
                {bets.map((bet) => (
                  <tr key={bet.id}>
                    <td>{bet.event}</td>
                    <td>{bet.selection}</td>
                    <td>{bet.market}</td>
                    <td>{formatNumber(bet.odds)}</td>
                    <td>{formatNumber(bet.stake)}u</td>
                    <td>{formatResult(bet.result)}</td>
                    <td>{bet.profitLoss === null ? '—' : `${formatNumber(bet.profitLoss)}u`}</td>
                    <td>{formatDate(bet.eventDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}
