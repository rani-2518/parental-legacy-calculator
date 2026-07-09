export default function FactorLedger({ factors }) {
  return (
    <div>
      <div className="eyebrow">Step 02 — Factor Ledger</div>
      <h2 className="section-title" style={{ marginTop: 6 }}>
        Mother vs Father, factor by factor
      </h2>
      {factors.map((f) => {
        const motherPct = (f.mother / f.total) * 100
        const fatherPct = 100 - motherPct
        return (
          <div className="ledger-row" key={f.key}>
            <div className="ledger-head">
              <span>{f.label}</span>
              <span className="range">
                range {f.min.toFixed(3)}–{f.max.toFixed(3)}
              </span>
            </div>
            <div className="ledger-bar">
              <div
                className="ledger-seg mother"
                style={{ width: `${motherPct}%` }}
                title={`Mother: ${f.mother}`}
              >
                {motherPct > 14 ? f.mother.toFixed(3) : ''}
              </div>
              <div
                className="ledger-seg father"
                style={{ width: `${fatherPct}%` }}
                title={`Father: ${f.father}`}
              >
                {fatherPct > 14 ? f.father.toFixed(3) : ''}
              </div>
            </div>
            <div className="ledger-total">Total: {f.total.toFixed(3)}</div>
          </div>
        )
      })}
    </div>
  )
}
