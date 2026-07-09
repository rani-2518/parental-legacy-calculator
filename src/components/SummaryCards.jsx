export default function SummaryCards({ result }) {
  const { motherTotal, fatherTotal, grandTotal, dominantParent } = result

  return (
    <div>
      <div className="legacy-banner">
        <span className="eyebrow">Parental legacy —</span>
        <span className={`badge ${dominantParent.toLowerCase()}`}>
          {dominantParent} holds the greater legacy
        </span>
      </div>

      <div className="summary-grid" style={{ marginTop: 20 }}>
        <div className="summary-card mother">
          <div className="label">Mother total</div>
          <div className="value">{motherTotal.toFixed(3)}</div>
        </div>
        <div className="summary-card father">
          <div className="label">Father total</div>
          <div className="value">{fatherTotal.toFixed(3)}</div>
        </div>
        <div className="summary-card grand">
          <div className="label">Grand total</div>
          <div className="value">{grandTotal.toFixed(3)}</div>
        </div>
      </div>
    </div>
  )
}
