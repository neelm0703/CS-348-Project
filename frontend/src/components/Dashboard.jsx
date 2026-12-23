import { useCallback, useEffect, useRef, useState } from 'react'
import { api, ApiError } from '../lib/api.js'
import { describeFilters, EMPTY_FILTERS, hasFilters } from '../lib/filters.js'
import { countByStatus } from '../lib/counts.js'
import TopBar from './TopBar.jsx'
import CountsPanel from './CountsPanel.jsx'
import FilterBar from './FilterBar.jsx'
import ApplicationsTable from './ApplicationsTable.jsx'
import EmptyState from './EmptyState.jsx'
import Modal from './Modal.jsx'
import DetailsModal from './DetailsModal.jsx'
import ApplicationFormModal from './ApplicationFormModal.jsx'

// Owns all server data. Every change calls refresh(), which reloads the list.
// The counts are worked out from that list, so the two always agree.
export default function Dashboard({ user, onLoggedOut }) {
  const [applications, setApplications] = useState([])
  const [statuses, setStatuses] = useState([])
  const [applied, setApplied] = useState(EMPTY_FILTERS)
  const [loaded, setLoaded] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [modal, setModal] = useState(null) // null | {type: 'details'|'create'|'edit', application?}

  const appliedRef = useRef(applied)
  const requestId = useRef(0)
  const statusesRef = useRef(null) // null until the first successful load

  const refresh = useCallback(async (filters = appliedRef.current) => {
    const id = ++requestId.current
    try {
      // Statuses never change, so they're only fetched until the first load succeeds.
      const [nextStatuses, nextApplications] = await Promise.all([
        statusesRef.current ?? api.listStatuses(),
        api.listApplications(filters),
      ])
      if (id !== requestId.current) return // a newer refresh has started
      statusesRef.current = nextStatuses
      appliedRef.current = filters
      setApplied(filters)
      setStatuses(nextStatuses)
      setApplications(nextApplications)
      setLoadError(null)
      setLoaded(true)
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return onLoggedOut()
      if (id === requestId.current) setLoadError("Couldn't load your applications. Check that the server is running, then try again.")
    }
  }, [onLoggedOut])

  useEffect(() => {
    refresh()
  }, [refresh])

  const applyFilters = (filters) => refresh(filters)
  const clearFilters = () => refresh(EMPTY_FILTERS)
  const openCreate = () => setModal({ type: 'create' })
  const openDetails = (application) => setModal({ type: 'details', application })
  const closeModal = () => setModal(null)
  const afterChange = () => {
    setModal(null)
    refresh()
  }

  const filtered = hasFilters(applied)
  const count = applications.length

  return (
    <div className="app">
      <TopBar user={user} onLoggedOut={onLoggedOut} />
      <main className="content">
        <div className="title-row">
          <div>
            <h1>Applications</h1>
            <p>{loaded ? `${count} ${count === 1 ? 'application' : 'applications'}` : ' '}</p>
          </div>
          {/* Needs the statuses (for the default "Applied"), so wait for the first load. */}
          <button type="button" className="btn btn-primary" onClick={openCreate} disabled={!loaded}>+ New application</button>
        </div>

        {loadError && (
          <div className="alert alert-row" role="alert">
            <span>{loadError}</span>
            <button type="button" className="btn" onClick={() => refresh()}>Try again</button>
          </div>
        )}

        {loaded && (
          <>
            <CountsPanel counts={countByStatus(statuses, applications)} />

            <section className="panel">
              {(count > 0 || filtered) && (
                <FilterBar statuses={statuses} applied={applied} onApply={applyFilters} onClear={clearFilters} />
              )}
              {count > 0 ? (
                <ApplicationsTable applications={applications} onOpen={openDetails} />
              ) : (
                <EmptyState
                  variant={filtered ? 'filtered' : 'none'}
                  summary={describeFilters(applied, statuses)}
                  onCreate={openCreate}
                  onClear={clearFilters}
                />
              )}
            </section>
          </>
        )}
      </main>

      {modal && (
        <Modal onClose={closeModal} labelledBy="modal-title" contentKey={modal.type}>
          {modal.type === 'details' && (
            <DetailsModal
              application={modal.application}
              onClose={closeModal}
              onEdit={() => setModal({ type: 'edit', application: modal.application })}
              onDeleted={afterChange}
              onSessionExpired={onLoggedOut}
            />
          )}
          {(modal.type === 'create' || modal.type === 'edit') && (
            <ApplicationFormModal
              key={modal.type}
              mode={modal.type}
              application={modal.application}
              statuses={statuses}
              onClose={closeModal}
              onCancel={() => setModal({ type: 'details', application: modal.application })}
              onSaved={afterChange}
              onSessionExpired={onLoggedOut}
            />
          )}
        </Modal>
      )}
    </div>
  )
}
