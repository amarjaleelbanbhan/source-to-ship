/** PLAN-01 title rule shared by the browser and ledger fixtures. */
export function normalizeTitle(raw: string): string | null {
  const title = raw.trim()
  const length = Array.from(title).length
  return length >= 1 && length <= 80 ? title : null
}
