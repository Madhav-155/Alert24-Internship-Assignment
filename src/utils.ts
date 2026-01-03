export function todayISO(): string {
  const d = new Date()
  d.setHours(0,0,0,0)
  return d.toISOString().slice(0,10)
}

export function isFutureDateISO(iso: string): boolean {
  if (!iso) return false
  const input = new Date(iso)
  input.setHours(0,0,0,0)
  const now = new Date()
  now.setHours(0,0,0,0)
  return input.getTime() > now.getTime()
}

export function isValidPhone10(s: string): boolean {
  return /^[0-9]{10}$/.test(s)
}

export function uid(): string { return Math.random().toString(36).slice(2,9) }
