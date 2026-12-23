// There is no colour column in the database, so statuses are coloured by name.
// Anything unrecognised gets the neutral grey that "Applied" uses.

const COLORS = {
  Applied: { text: '#5F656B', tint: '#ECEEF0' },
  OA: { text: '#2B5D86', tint: '#E2ECF5' },
  Interviewing: { text: '#84650E', tint: '#F6EDD3' },
  Offer: { text: '#2D6843', tint: '#E1EEE5' },
  Accepted: { text: '#1C5532', tint: '#D2E7D9' },
  Rejected: { text: '#963A30', tint: '#F5E3E0' },
  Withdrawn: { text: '#765843', tint: '#EEE6DF' },
}

export function statusColor(name) {
  return COLORS[name] ?? COLORS.Applied
}
