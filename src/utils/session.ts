/**
 * Draws a randomized subset of `limit` exercises from `pool` using Fisher-Yates shuffle.
 * Prevents players from playing the entire question bank in one run or sharing fixed answers.
 */
export function pickSessionRounds<T>(pool: T[], limit: number): T[] {
  const safeLimit = Math.max(1, Math.min(pool.length, Math.floor(limit)))
  const copy = [...pool]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = copy[i]
    copy[i] = copy[j]
    copy[j] = tmp
  }
  return copy.slice(0, safeLimit)
}
