import { useEffect, useState } from 'react'
import DOBInput from './components/DOBInput'
import SummaryCards from './components/SummaryCards'
import FactorLedger from './components/FactorLedger'
import LegacyChart from './components/LegacyChart'
import ExportButtons from './components/ExportButtons'
import ThemeToggle from './components/ThemeToggle'
import HistoryPanel from './components/HistoryPanel'
import { validateDOB, calculateLifeFactors } from './utils/calculator'

const HISTORY_KEY = 'legacy-calculator-history'
const THEME_KEY = 'legacy-calculator-theme'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light')
  const [dobLabel, setDobLabel] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  }, [history])

  const handleCalculate = (ddmmyyyyLabel) => {
    const validation = validateDOB(ddmmyyyyLabel)
    if (!validation.valid) {
      setError(validation.error)
      setResult(null)
      return
    }
    setError('')
    setDobLabel(ddmmyyyyLabel)
    const calc = calculateLifeFactors(validation.day, validation.month, validation.year)
    setResult(calc)
  }

  const handleSave = () => {
    if (!result) return
    const entry = { id: Date.now(), dobLabel, result }
    setHistory((prev) => [entry, ...prev].slice(0, 20))
  }

  const handleLoad = (entry) => {
    setDobLabel(entry.dobLabel)
    setResult(entry.result)
    setError('')
  }

  const handleDelete = (id) => {
    setHistory((prev) => prev.filter((h) => h.id !== id))
  }

  const handleClear = () => setHistory([])

  return (
    <>
      <header className="app-header">
        <div>
          <h1 className="app-title">
            Parental <em>Legacy</em> &amp; Life Factors Calculator
          </h1>
          <p className="app-subtitle">
            Enter a date of birth to reveal how Mother and Father each contribute to your seven
            inherited life factors — genetics, vitality, mind, intellect, emotion, spirit and soul.
          </p>
        </div>
        <ThemeToggle theme={theme} onToggle={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
      </header>

      <div className="panel">
        <DOBInput onCalculate={handleCalculate} error={error} />
      </div>

      {result && (
        <>
          <div className="panel">
            <SummaryCards result={result} />
          </div>

          <div className="panel">
            <FactorLedger factors={result.factors} />
          </div>

          <div className="panel">
            <LegacyChart factors={result.factors} theme={theme} />
          </div>

          <div className="panel">
            <div className="eyebrow">Step 04 — Keep a record</div>
            <h2 className="section-title" style={{ marginTop: 6 }}>
              Save or export this result
            </h2>
            <ExportButtons result={result} dobLabel={dobLabel} onSave={handleSave} />
          </div>
        </>
      )}

      <HistoryPanel
        history={history}
        onLoad={handleLoad}
        onDelete={handleDelete}
        onClear={handleClear}
      />

      <p className="footer-note">
        Values are generated deterministically from the selected date — the same date of birth
        always produces the same legacy reading.
      </p>
    </>
  )
}
