import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { login, saveToken } from '../services/auth.service'

import './LoginPage.css'

export function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setLoading(true)
    setError('')

    try {
      const response = await login(email, password)

      saveToken(response.token)
      navigate('/admin')
    } catch {
      setError('E-mail ou senha inválidos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-shell">
      <header className="login-header">
        <a className="login-wordmark" href="/resultados">
          WINRINA
        </a>
      </header>

      <main className="login-page">
        <section className="login-card">
          <div className="login-card-header">
            <span className="login-kicker">ADMINISTRAÇÃO</span>

            <h1>Acessar painel</h1>

            <p>Entre com suas credenciais para gerenciar as apostas.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="email">E-mail</label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@winrina.test"
                autoComplete="email"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Senha</label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Sua senha"
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <button className="login-button" type="submit" disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}
