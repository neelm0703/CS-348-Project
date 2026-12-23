import StatusTag from './StatusTag.jsx'

export default function CountsPanel({ counts }) {
  return (
    <section className="panel counts" aria-label="Applications by status">
      {counts.map((row) => (
        <StatusTag key={row.status_id} name={row.name} count={row.count} />
      ))}
    </section>
  )
}
