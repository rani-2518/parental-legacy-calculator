import { useState } from 'react'

// Converts a native <input type="date"> value (YYYY-MM-DD) into DD/MM/YYYY
function toDDMMYYYY(isoValue) {
  if (!isoValue) return ''
  const [y, m, d] = isoValue.split('-')
  return `${d}/${m}/${y}`
}

export default function DOBInput({ onCalculate, error }) {
  const [isoValue, setIsoValue] = useState('')
  const today = new Date().toISOString().split('T')[0]

  const handleChange = (e) => {
    const value = e.target.value
    setIsoValue(value)
    if (value) {
      onCalculate(toDDMMYYYY(value))
    }
  }

  return (
    <div>
      <div className="eyebrow">Step 01 — Date of Birth</div>
      <h2 style={{ margin: '6px 0 18px' }}>Enter your date of birth</h2>
      <div className="dob-form">
        <div className="dob-field">
          <label htmlFor="dob">Date of birth (DD/MM/YYYY)</label>
          <input
            id="dob"
            type="date"
            value={isoValue}
            max={today}
            onChange={handleChange}
          />
        </div>
      </div>
      {error && <div className="error-text">⚠ {error}</div>}
    </div>
  )
}
