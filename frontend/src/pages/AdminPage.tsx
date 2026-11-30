import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { logout } from '../services/auth.service'
import { createBet, getBets, importBetsCsv, updateBetResult } from '../services/bets.service'
import type { Bet, BetResult, BetType } from '../types/bet'

import './AdminPage.css'

const initialForm = {
  event: '',
  selection: '',
  market: '',
  sport: 'Futebol',
  odds: '',
  stake: '',
  bookmaker: '',
  type: 'SIMPLE' as BetType,
  eventDate: '',
  result: 'PENDING' as BetResult,
}

const resultOptions: { value: BetResult; label: string }[] = [
  { value: 'PENDING', label: 'Pendente' },
  { value: 'GREEN', label: 'Green' },
  { value: 'RED', label: 'Red' },
  { value: 'HALF_GREEN', label: 'Half Green' },
  { value: 'HALF_RED', label: 'Half Red' },
  { value: 'VOID', label: 'Void' },
]

function resultClass(result: BetResult) {
  return `admin-result admin-result-${result.toLowerCase().replace('_', '-')}`
}

export function AdminPage() {
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)

  const [bets, setBets] = useState<Bet[]>([])
  const [selectedResults, setSelectedResults] = useState<Record<string, BetResult>>({})

  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [importing, setImporting] = useState(false)
  const [importResult, setImportResult] = useState('')

  const [loading, setLoading] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function loadBets() {
    const response = await getBets()

    setBets(response.bets)

    setSelectedResults(
      Object.fromEntries(response.bets.map((bet) => [bet.id, bet.result])) as Record<
        string,
        BetResult
      >,
    )
  }

  useEffect(() => {
    void getBets()
      .then((response) => {
        setBets(response.bets)

        setSelectedResults(
          Object.fromEntries(response.bets.map((bet) => [bet.id, bet.result])) as Record<
            string,
            BetResult
          >,
        )
      })
      .catch(() => {
        setError('Não foi possível carregar as apostas.')
      })
  }, [])

  function handleLogout() {
    logout()
    navigate('/admin/login')
  }

  function updateField(name: string, value: string) {
    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setLoading(true)
    setError('')
    setSuccess('')
    setImportResult('')

    try {
      await createBet({
        event: form.event,
        selection: form.selection,
        market: form.market,
        sport: form.sport,
        odds: Number(form.odds),
        stake: Number(form.stake),
        bookmaker: form.bookmaker,
        type: form.type,
        eventDate: new Date(form.eventDate).toISOString(),
        result: form.result,
      })

      setForm(initialForm)
      setSuccess('Aposta cadastrada com sucesso.')

      await loadBets()
    } catch {
      setError('Não foi possível cadastrar a aposta.')
    } finally {
      setLoading(false)
    }
  }

  async function handleUpdateResult(id: string) {
    const result = selectedResults[id]

    if (!result) {
      return
    }

    setUpdatingId(id)
    setError('')
    setSuccess('')
    setImportResult('')

    try {
      await updateBetResult(id, result)
      await loadBets()

      setSuccess('Resultado atualizado com sucesso.')
    } catch {
      setError('Não foi possível atualizar o resultado.')
    } finally {
      setUpdatingId(null)
    }
  }

  async function handleCsvImport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!csvFile) {
      setError('Selecione um arquivo CSV.')
      return
    }

    setImporting(true)
    setError('')
    setSuccess('')
    setImportResult('')

    try {
      const response = await importBetsCsv(csvFile)

      setImportResult(
        `${response.imported} importadas · ${response.failed} rejeitadas · ${response.totalRows} linhas processadas`,
      )

      setCsvFile(null)

      await loadBets()
    } catch {
      setError('Não foi possível importar o arquivo CSV.')
    } finally {
      setImporting(false)
    }
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <a className="admin-wordmark" href="/resultados">
          WINRINA
        </a>

        <div className="admin-header-actions">
          <span>Área administrativa</span>

          <button type="button" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </header>

      <main className="admin-page">
        <section className="admin-intro">
          <p>PAINEL ADMINISTRATIVO</p>
          <h1>Gerenciar apostas</h1>
          <span>Cadastre novas apostas, importe arquivos CSV e liquide resultados.</span>
        </section>

        {error && (
          <div className="admin-feedback admin-feedback-error" role="alert">
            {error}
          </div>
        )}

        {success && <div className="admin-feedback admin-feedback-success">{success}</div>}

        <div className="admin-top-grid">
          <section className="admin-panel">
            <header className="admin-panel-header">
              <div>
                <span className="admin-panel-kicker">CADASTRO MANUAL</span>
                <h2>Nova aposta</h2>
              </div>
            </header>

            <form className="admin-form" onSubmit={handleSubmit}>
              <div className="admin-field admin-field-wide">
                <label htmlFor="event">Evento</label>

                <input
                  id="event"
                  value={form.event}
                  onChange={(event) => updateField('event', event.target.value)}
                  placeholder="Ex.: Flamengo x Palmeiras"
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="selection">Seleção</label>

                <input
                  id="selection"
                  value={form.selection}
                  onChange={(event) => updateField('selection', event.target.value)}
                  placeholder="Ex.: Flamengo"
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="market">Mercado</label>

                <input
                  id="market"
                  value={form.market}
                  onChange={(event) => updateField('market', event.target.value)}
                  placeholder="Ex.: Moneyline"
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="sport">Esporte</label>

                <input
                  id="sport"
                  value={form.sport}
                  onChange={(event) => updateField('sport', event.target.value)}
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="bookmaker">Casa</label>

                <input
                  id="bookmaker"
                  value={form.bookmaker}
                  onChange={(event) => updateField('bookmaker', event.target.value)}
                  placeholder="Ex.: Bet365"
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="odds">Odd</label>

                <input
                  id="odds"
                  type="number"
                  min="1.01"
                  step="0.01"
                  value={form.odds}
                  onChange={(event) => updateField('odds', event.target.value)}
                  placeholder="1.90"
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="stake">Stake</label>

                <input
                  id="stake"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.stake}
                  onChange={(event) => updateField('stake', event.target.value)}
                  placeholder="1"
                  required
                />
              </div>

              <div className="admin-field">
                <label htmlFor="type">Tipo</label>

                <select
                  id="type"
                  value={form.type}
                  onChange={(event) => updateField('type', event.target.value)}
                >
                  <option value="SIMPLE">Simples</option>
                  <option value="MULTIPLE">Múltipla</option>
                </select>
              </div>

              <div className="admin-field">
                <label htmlFor="result">Resultado</label>

                <select
                  id="result"
                  value={form.result}
                  onChange={(event) => updateField('result', event.target.value)}
                >
                  {resultOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-field admin-field-wide">
                <label htmlFor="eventDate">Data do evento</label>

                <input
                  id="eventDate"
                  type="datetime-local"
                  value={form.eventDate}
                  onChange={(event) => updateField('eventDate', event.target.value)}
                  required
                />
              </div>

              <button
                className="admin-primary-button admin-field-wide"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Cadastrando...' : 'Cadastrar aposta'}
              </button>
            </form>
          </section>

          <section className="admin-panel admin-import-panel">
            <header className="admin-panel-header">
              <div>
                <span className="admin-panel-kicker">IMPORTAÇÃO</span>
                <h2>Importar CSV</h2>
              </div>
            </header>

            <p className="admin-panel-description">
              Importe várias apostas de uma vez utilizando o formato CSV suportado pela plataforma.
            </p>

            <form className="admin-csv-form" onSubmit={handleCsvImport}>
              <label className="admin-file-input" htmlFor="csvFile">
                <span className="admin-file-icon">↑</span>

                <strong>{csvFile ? csvFile.name : 'Selecionar arquivo CSV'}</strong>

                <small>
                  {csvFile ? 'Arquivo pronto para importação' : 'Clique para escolher um arquivo'}
                </small>

                <input
                  id="csvFile"
                  type="file"
                  accept=".csv,text/csv"
                  onChange={(event) => setCsvFile(event.target.files?.[0] ?? null)}
                />
              </label>

              <button
                className="admin-secondary-button"
                type="submit"
                disabled={importing || !csvFile}
              >
                {importing ? 'Importando...' : 'Importar apostas'}
              </button>
            </form>

            {importResult && <div className="admin-import-result">{importResult}</div>}
          </section>
        </div>

        <section className="admin-panel admin-management-panel">
          <header className="admin-management-header">
            <div>
              <span className="admin-panel-kicker">LIQUIDAÇÃO</span>
              <h2>Gerenciar resultados</h2>

              <p>Atualize o resultado das apostas registradas na plataforma.</p>
            </div>

            <span className="admin-bet-count">
              {bets.length} {bets.length === 1 ? 'aposta' : 'apostas'}
            </span>
          </header>

          {bets.length === 0 ? (
            <div className="admin-empty">
              <strong>Nenhuma aposta registrada.</strong>
              <span>As apostas cadastradas aparecerão aqui.</span>
            </div>
          ) : (
            <div className="admin-bet-list">
              {bets.map((bet) => (
                <article className="admin-bet-row" key={bet.id}>
                  <div className="admin-bet-main">
                    <div className="admin-bet-title">
                      <strong>{bet.event}</strong>

                      <span className={resultClass(bet.result)}>
                        {resultOptions.find((option) => option.value === bet.result)?.label}
                      </span>
                    </div>

                    <div className="admin-bet-meta">
                      <span>{bet.selection}</span>
                      <span>Odd {bet.odds}</span>
                      <span>{bet.stake}u</span>
                      <span>{bet.bookmaker}</span>
                    </div>
                  </div>

                  <div className="admin-bet-actions">
                    <select
                      value={selectedResults[bet.id] ?? bet.result}
                      onChange={(event) =>
                        setSelectedResults((current) => ({
                          ...current,
                          [bet.id]: event.target.value as BetResult,
                        }))
                      }
                    >
                      {resultOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>

                    <button
                      className="admin-secondary-button"
                      type="button"
                      disabled={updatingId === bet.id}
                      onClick={() => handleUpdateResult(bet.id)}
                    >
                      {updatingId === bet.id ? 'Salvando...' : 'Salvar'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
