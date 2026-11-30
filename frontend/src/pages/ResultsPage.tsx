import { useEffect, useState } from 'react'

import { getBets } from '../services/bets.service'
import { getDashboard } from '../services/dashboard.service'
import type { Bet, BetResult } from '../types/bet'
import type { DashboardMetrics } from '../types/dashboard'

import './ResultsPage.css'

type PageStatus = 'loading' | 'success' | 'error'

const resultLabels: Record<BetResult, string> = {
  PENDING: 'Pendente',
  GREEN: 'Green',
  RED: 'Red',
  HALF_GREEN: 'Half Green',
  HALF_RED: 'Half Red',
  VOID: 'Void',
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

function getResultClass(result: BetResult) {
  return `result-badge result-${result.toLowerCase().replace('_', '-')}`
}

function getProfitClass(value: number | null) {
  if (value === null || value === 0) {
    return 'profit-neutral'
  }

  return value > 0 ? 'profit-positive' : 'profit-negative'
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
    return (
      <main className="page-feedback">
        <div className="loading-indicator" />
        <p>Carregando resultados...</p>
      </main>
    )
  }

  if (status === 'error' || !dashboard) {
    return (
      <main className="page-feedback">
        <strong>Não foi possível carregar os resultados.</strong>
        <p>Tente novamente em alguns instantes.</p>
      </main>
    )
  }

  return (
    <div className="results-shell">
      <header className="site-header">
        <a className="wordmark" href="/resultados">
          WINRINA
        </a>
      </header>

      <main className="results-page">
        <section className="metrics-grid" aria-label="Indicadores de desempenho">
          <article className="metric-card metric-card-highlight">
            <div className="metric-heading">
              <span>P/L TOTAL</span>
              <span className="metric-accent">↗</span>
            </div>

            <strong className={`metric-value ${getProfitClass(dashboard.profitLoss)}`}>
              {dashboard.profitLoss > 0 ? '+' : ''}
              {formatNumber(dashboard.profitLoss)}u
            </strong>

            <small>Lucro acumulado</small>
          </article>

          <article className="metric-card">
            <div className="metric-heading">
              <span>ROI</span>
              <span className="metric-info">i</span>
            </div>

            <strong className="metric-value metric-orange">
              {dashboard.roi > 0 ? '+' : ''}
              {formatNumber(dashboard.roi)}%
            </strong>

            <small>Retorno sobre a stake</small>
          </article>

          <article className="metric-card">
            <div className="metric-heading">
              <span>WIN RATE</span>
            </div>

            <strong className="metric-value">{formatNumber(dashboard.winRate)}%</strong>

            <small>Taxa de acerto</small>
          </article>

          <article className="metric-card">
            <div className="metric-heading">
              <span>PROGRESSÃO</span>
            </div>

            <strong className="metric-value">{formatNumber(dashboard.progression)}%</strong>

            <small>Meta de 150u</small>
          </article>

          <article className="metric-card">
            <div className="metric-heading">
              <span>ODD MÉDIA</span>
            </div>

            <strong className="metric-value">{formatNumber(dashboard.averageOdds)}</strong>

            <small>Média das odds</small>
          </article>

          <article className="metric-card">
            <div className="metric-heading">
              <span>APOSTAS</span>
            </div>

            <strong className="metric-value">{dashboard.totalBets}</strong>

            <small>Apostas resolvidas</small>
          </article>
        </section>

        <section className="history-panel">
          <header className="history-header">
            <div>
              <h1>Histórico de apostas</h1>

              <p>Todas as apostas registradas e seus respectivos resultados.</p>
            </div>
          </header>

          {bets.length === 0 ? (
            <div className="empty-state">
              <strong>Nenhuma aposta registrada</strong>

              <p>As apostas cadastradas na plataforma aparecerão aqui.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Evento</th>
                    <th>Seleção</th>
                    <th>Mercado</th>
                    <th>Casa</th>
                    <th>Odd</th>
                    <th>Stake</th>
                    <th>Resultado</th>
                    <th>P/L</th>
                  </tr>
                </thead>

                <tbody>
                  {bets.map((bet) => (
                    <tr key={bet.id}>
                      <td className="date-cell">{formatDate(bet.eventDate)}</td>

                      <td>
                        <div className="event-cell">
                          <strong>{bet.event}</strong>
                          <span>{bet.sport}</span>
                        </div>
                      </td>

                      <td className="selection-cell">{bet.selection}</td>

                      <td>{bet.market}</td>

                      <td>{bet.bookmaker}</td>

                      <td className="numeric-cell">{formatNumber(bet.odds)}</td>

                      <td className="numeric-cell">{formatNumber(bet.stake)}u</td>

                      <td>
                        <span className={getResultClass(bet.result)}>
                          {resultLabels[bet.result]}
                        </span>
                      </td>

                      <td className={`numeric-cell profit-cell ${getProfitClass(bet.profitLoss)}`}>
                        {bet.profitLoss === null
                          ? '—'
                          : `${bet.profitLoss > 0 ? '+' : ''}${formatNumber(bet.profitLoss)}u`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="results-footer">
          <span>WINRINA</span>
          <span>Performance transparente.</span>
        </footer>
      </main>
    </div>
  )
}
