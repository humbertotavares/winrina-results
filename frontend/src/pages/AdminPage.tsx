import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { logout } from '../services/auth.service'
import { createBet, getBets, importBetsCsv, updateBetResult } from '../services/bets.service'
import type { Bet, BetResult, BetType } from '../types/bet'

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
    <main>
      <header>
        <h1>Administração</h1>

        <button type="button" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <section>
        <h2>Nova aposta</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="event">Evento</label>

          <input
            id="event"
            value={form.event}
            onChange={(event) => updateField('event', event.target.value)}
            required
          />

          <label htmlFor="selection">Seleção</label>

          <input
            id="selection"
            value={form.selection}
            onChange={(event) => updateField('selection', event.target.value)}
            required
          />

          <label htmlFor="market">Mercado</label>

          <input
            id="market"
            value={form.market}
            onChange={(event) => updateField('market', event.target.value)}
            required
          />

          <label htmlFor="sport">Esporte</label>

          <input
            id="sport"
            value={form.sport}
            onChange={(event) => updateField('sport', event.target.value)}
            required
          />

          <label htmlFor="odds">Odd</label>

          <input
            id="odds"
            type="number"
            min="1.01"
            step="0.01"
            value={form.odds}
            onChange={(event) => updateField('odds', event.target.value)}
            required
          />

          <label htmlFor="stake">Stake</label>

          <input
            id="stake"
            type="number"
            min="0.01"
            step="0.01"
            value={form.stake}
            onChange={(event) => updateField('stake', event.target.value)}
            required
          />

          <label htmlFor="bookmaker">Casa</label>

          <input
            id="bookmaker"
            value={form.bookmaker}
            onChange={(event) => updateField('bookmaker', event.target.value)}
            required
          />

          <label htmlFor="type">Tipo</label>

          <select
            id="type"
            value={form.type}
            onChange={(event) => updateField('type', event.target.value)}
          >
            <option value="SIMPLE">Simples</option>
            <option value="MULTIPLE">Múltipla</option>
          </select>

          <label htmlFor="eventDate">Data do evento</label>

          <input
            id="eventDate"
            type="datetime-local"
            value={form.eventDate}
            onChange={(event) => updateField('eventDate', event.target.value)}
            required
          />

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

          <button type="submit" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar aposta'}
          </button>
        </form>
      </section>

      <section>
        <h2>Importar CSV</h2>

        <form onSubmit={handleCsvImport}>
          <label htmlFor="csvFile">Arquivo CSV</label>

          <input
            id="csvFile"
            type="file"
            accept=".csv,text/csv"
            onChange={(event) => {
              setCsvFile(event.target.files?.[0] ?? null)
            }}
          />

          <button type="submit" disabled={importing || !csvFile}>
            {importing ? 'Importando...' : 'Importar apostas'}
          </button>
        </form>

        {importResult && <p>{importResult}</p>}
      </section>

      <section>
        <h2>Gerenciar resultados</h2>

        {bets.length === 0 ? (
          <p>Nenhuma aposta registrada.</p>
        ) : (
          <div>
            {bets.map((bet) => (
              <article key={bet.id}>
                <strong>{bet.event}</strong>

                <p>
                  {bet.selection} · Odd {bet.odds} · Stake {bet.stake}u
                </p>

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
                  type="button"
                  disabled={updatingId === bet.id}
                  onClick={() => handleUpdateResult(bet.id)}
                >
                  {updatingId === bet.id ? 'Atualizando...' : 'Salvar resultado'}
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {error && <p role="alert">{error}</p>}
      {success && <p>{success}</p>}
    </main>
  )
}
