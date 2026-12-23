// Counts the (already filtered) applications per status. Worked out from the
// same rows as the table, so the counts and the list always agree.
export function countByStatus(statuses, applications) {
  const counts = new Map()
  for (const a of applications) counts.set(a.status_id, (counts.get(a.status_id) ?? 0) + 1)
  return statuses.map(({ status_id, name }) => ({ status_id, name, count: counts.get(status_id) ?? 0 }))
}
