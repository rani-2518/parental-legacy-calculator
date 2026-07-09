import jsPDF from 'jspdf'

export function exportToCSV(result, dobLabel) {
  const rows = [
    ['Parental Legacy & Life Factors Calculator'],
    ['Date of Birth', dobLabel],
    ['Dominant Parent', result.dominantParent],
    [],
    ['Factor', 'Mother Value', 'Father Value', 'Total'],
    ...result.factors.map((f) => [f.label, f.mother, f.father, f.total]),
    [],
    ['Mother Total', result.motherTotal],
    ['Father Total', result.fatherTotal],
    ['Grand Total', result.grandTotal],
  ]

  const csvContent = rows.map((row) => row.join(',')).join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', `legacy-report-${dobLabel.replace(/\//g, '-')}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function exportToPDF(result, dobLabel) {
  const doc = new jsPDF()
  const marginX = 18
  let y = 20

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.text('Parental Legacy & Life Factors Report', marginX, y)

  y += 10
  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')
  doc.text(`Date of Birth: ${dobLabel}`, marginX, y)
  y += 7
  doc.text(`Dominant Parental Legacy: ${result.dominantParent}`, marginX, y)

  y += 12
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.text('Factor', marginX, y)
  doc.text('Mother', marginX + 90, y)
  doc.text('Father', marginX + 120, y)
  doc.text('Total', marginX + 150, y)
  y += 3
  doc.setDrawColor(180)
  doc.line(marginX, y, 192, y)
  y += 7

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  result.factors.forEach((f) => {
    doc.text(f.label, marginX, y)
    doc.text(String(f.mother), marginX + 90, y)
    doc.text(String(f.father), marginX + 120, y)
    doc.text(String(f.total), marginX + 150, y)
    y += 8
  })

  y += 4
  doc.line(marginX, y, 192, y)
  y += 8
  doc.setFont('helvetica', 'bold')
  doc.text(`Mother Total: ${result.motherTotal}`, marginX, y)
  y += 7
  doc.text(`Father Total: ${result.fatherTotal}`, marginX, y)
  y += 7
  doc.text(`Grand Total: ${result.grandTotal}`, marginX, y)

  doc.save(`legacy-report-${dobLabel.replace(/\//g, '-')}.pdf`)
}
