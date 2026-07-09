import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'

export default function LegacyChart({ factors, theme }) {
  const data = factors.map((f) => ({
    name: f.label.replace(' ', '\n'),
    Mother: f.mother,
    Father: f.father,
  }))

  const gridColor = theme === 'dark' ? '#2c3340' : '#e2d5b0'
  const textColor = theme === 'dark' ? '#9a9284' : '#6b6152'

  return (
    <div>
      <div className="eyebrow">Step 03 — Visual Comparison</div>
      <h2 className="section-title" style={{ marginTop: 6 }}>
        Mother vs Father across all factors
      </h2>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: textColor }}
              interval={0}
              angle={-25}
              textAnchor="end"
              height={70}
            />
            <YAxis tick={{ fontSize: 11, fill: textColor }} />
            <Tooltip
              contentStyle={{
                fontFamily: 'IBM Plex Mono, monospace',
                fontSize: 12,
                background: theme === 'dark' ? '#1b2029' : '#fffdf8',
                border: `1px solid ${gridColor}`,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'Work Sans, sans-serif' }} />
            <Bar dataKey="Mother" fill="#c1594b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Father" fill="#2e6e67" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
