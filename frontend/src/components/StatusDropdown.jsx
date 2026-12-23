import { useEffect, useId, useRef, useState } from 'react'
import StatusTag from './StatusTag.jsx'

// Single-select status picker. The list takes focus when it opens, so the
// arrow keys, Enter and Escape work without a mouse.
export default function StatusDropdown({ id, statuses, value, onChange, invalid }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const wrapRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)
  const listId = useId()

  const selected = statuses.find((s) => s.status_id === value) ?? null
  const total = statuses.length

  useEffect(() => {
    if (!open) return
    const onPointer = (e) => !wrapRef.current?.contains(e.target) && close(false)
    listRef.current?.focus()
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [open])

  function openList() {
    setActive(Math.max(0, statuses.findIndex((s) => s.status_id === value)))
    setOpen(true)
  }

  function close(refocus = true) {
    setOpen(false)
    if (refocus) triggerRef.current?.focus()
  }

  function choose(status) {
    onChange(status.status_id)
    close()
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      e.stopPropagation() // close the list, not the modal
      close()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (total ? (i + 1) % total : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (total ? (i - 1 + total) % total : 0))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault() // don't submit the form
      if (total) choose(statuses[Math.min(active, total - 1)])
    } else if (e.key === 'Tab') {
      close(false)
    }
  }

  const optionId = (i) => `${listId}-opt-${i}`

  return (
    <div className="dropdown-wrap" ref={wrapRef}>
      <button ref={triggerRef} id={id} type="button" className={`select select-full${invalid ? ' error' : ''}`}
        aria-haspopup="listbox" aria-expanded={open} onClick={() => (open ? close() : openList())}>
        {selected ? <StatusTag name={selected.name} /> : <span className="ph">Choose a status</span>}
        <span className="chev" aria-hidden="true" />
      </button>
      {open && (
        <div className="dropdown status-list">
          <div id={listId} role="listbox" aria-label="Statuses" ref={listRef} className="opt-scroll" tabIndex={-1}
            aria-activedescendant={total ? optionId(Math.min(active, total - 1)) : undefined} onKeyDown={onKeyDown}>
            {statuses.map((s, i) => (
              <div key={s.status_id} id={optionId(i)} role="option" aria-selected={s.status_id === value}
                className={`opt${i === active ? ' active' : ''}`}
                onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(s)}>
                <StatusTag name={s.name} />
                {s.status_id === value && <span className="check" aria-hidden="true">✓</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
