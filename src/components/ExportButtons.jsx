import { exportToCSV, exportToPDF } from '../utils/export'

export default function ExportButtons({ result, dobLabel, onSave }) {
  return (
    <div className="btn-row">
      <button className="btn primary" onClick={onSave}>
        Save result
      </button>
      <button className="btn" onClick={() => exportToCSV(result, dobLabel)}>
        Export CSV
      </button>
      <button className="btn" onClick={() => exportToPDF(result, dobLabel)}>
        Export PDF
      </button>
    </div>
  )
}
