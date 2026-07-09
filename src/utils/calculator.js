import { FACTORS } from './factors'

/**
 * Deterministic seeded PRNG (mulberry32) so the exact same Date of Birth
 * always produces the exact same result set — a real "calculator", not a
 * dice roll that changes every render.
 */
function mulberry32(seed) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function seedFromDate(day, month, year) {
  // Fold the date into a single 32-bit-ish integer seed.
  return day * 977 + month * 92821 + year * 7 + day * month * year
}

/**
 * Validates a DOB string in DD/MM/YYYY format.
 * Returns { valid: boolean, error?: string, date?: Date }
 */
export function validateDOB(dobString) {
  if (!dobString) return { valid: false, error: 'Please select a date of birth.' }

  const parts = dobString.split('/')
  let day, month, year

  if (parts.length === 3) {
    ;[day, month, year] = parts.map((p) => parseInt(p, 10))
  } else {
    return { valid: false, error: 'Date must be in DD/MM/YYYY format.' }
  }

  if (!day || !month || !year) {
    return { valid: false, error: 'Please provide a complete, valid date.' }
  }

  const date = new Date(year, month - 1, day)
  const isRealDate =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day

  if (!isRealDate) {
    return { valid: false, error: 'That date does not exist on the calendar.' }
  }

  const today = new Date()
  today.setHours(23, 59, 59, 999)
  if (date > today) {
    return { valid: false, error: 'Date of birth cannot be in the future.' }
  }

  const earliest = new Date(1900, 0, 1)
  if (date < earliest) {
    return { valid: false, error: 'Please enter a date after 1 Jan 1900.' }
  }

  return { valid: true, day, month, year, date }
}

/**
 * Core calculation engine.
 *
 * Rules applied (per the brief):
 *  - Odd day of month  -> Mother values are higher
 *  - Even day of month -> Father values are higher
 *  - Mother + Father = Total, for every single factor
 *  - Sum(all Mother) + Sum(all Father) = 100 (the Grand Total)
 */
export function calculateLifeFactors(day, month, year) {
  const isOdd = day % 2 === 1
  const rand = mulberry32(seedFromDate(day, month, year))

  // Step 1: generate a raw value for every factor, within its allowed range.
  const raw = FACTORS.map((f) => f.min + rand() * (f.max - f.min))
  const rawSum = raw.reduce((a, b) => a + b, 0)

  // Step 2: scale every factor so the grand total is exactly 100.
  const scale = 100 / rawSum

  // Step 3: split each scaled total between Mother and Father.
  // The "dominant" parent (Mother on odd days, Father on even days) always
  // receives the larger share, with a small per-factor variation so the
  // split isn't a flat, identical ratio across every factor.
  const results = FACTORS.map((f, i) => {
    const total = raw[i] * scale
    const jitter = rand() * 0.14 // 0 - 0.14 variation
    const dominantShare = 0.56 + jitter // dominant parent gets 56% - 70%

    const motherShare = isOdd ? dominantShare : 1 - dominantShare
    const motherValue = total * motherShare
    const fatherValue = total - motherValue

    return {
      key: f.key,
      label: f.label,
      min: f.min,
      max: f.max,
      mother: round3(motherValue),
      father: round3(fatherValue),
    }
  })

  // Re-balance rounding drift on the dominant parent's last factor so that
  // Sum(Mother) + Sum(Father) is exactly 100.000, then derive Total = Mother + Father
  // for every factor (guaranteeing the per-factor identity holds exactly).
  const roundedSum = results.reduce((s, r) => s + r.mother + r.father, 0)
  const drift = round3(100 - roundedSum)
  const last = results[results.length - 1]
  if (isOdd) {
    last.mother = round3(last.mother + drift)
  } else {
    last.father = round3(last.father + drift)
  }

  results.forEach((r) => {
    r.total = round3(r.mother + r.father)
  })

  const motherTotal = round3(results.reduce((s, r) => s + r.mother, 0))
  const fatherTotal = round3(results.reduce((s, r) => s + r.father, 0))
  const grandTotal = round3(motherTotal + fatherTotal)

  return {
    dominantParent: isOdd ? 'Mother' : 'Father',
    day,
    month,
    year,
    factors: results,
    motherTotal,
    fatherTotal,
    grandTotal,
  }
}

function round3(n) {
  return Math.round(n * 1000) / 1000
}
