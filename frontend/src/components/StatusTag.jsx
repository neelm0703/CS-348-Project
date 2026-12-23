import { statusColor } from '../lib/statusColors.js'

// name is the status name. count is optional.
export default function StatusTag({ name, count }) {
  const { text, tint } = statusColor(name)
  return (
    <span className="tag" style={{ color: text, background: tint }} title={name}>
      {name}
      {count !== undefined && <b>{count}</b>}
    </span>
  )
}
