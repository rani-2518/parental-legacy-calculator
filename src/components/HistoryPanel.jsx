export default function HistoryPanel({ history, onLoad, onDelete, onClear }) {
  if (!history.length) return null

  return (
    <div className="panel">
      <div className="eyebrow">Saved locally</div>
      <h2 className="section-title" style={{ marginTop: 6 }}>
        Saved results
      </h2>
      {history.map((h) => (
        <div className="history-item" key={h.id}>
          <span>
            {h.dobLabel} — dominant: {h.result.dominantParent}
          </span>
          <span>
            <button onClick={() => onLoad(h)}>Load</button>{' '}
            <button onClick={() => onDelete(h.id)}>Delete</button>
          </span>
        </div>
      ))}
      <div className="btn-row">
        <button className="btn" onClick={onClear}>
          Clear all
        </button>
      </div>
    </div>
  )
}
