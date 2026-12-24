import { useEffect, useState } from "react"

const NOTE_KEY = "pokedex-note"
const secondaryButtonClass = "rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"

export default function TrainerNote() {
  const [draft, setDraft] = useState("")
  const [savedNote, setSavedNote] = useState(() => {
    try {
      return localStorage.getItem(NOTE_KEY) ?? ""
    } catch {
      return ""
    }
  })
  const [error, setError] = useState("")

  useEffect(() => {
    try {
      localStorage.setItem(NOTE_KEY, savedNote)
    } catch {
      // The note still works in memory when browser storage is unavailable.
    }
  }, [savedNote])

  const trimmedDraft = draft.trim()

  function handleSubmit(event) {
    event.preventDefault()

    if (trimmedDraft.length < 5) {
      setError("Enter at least 5 characters.")
      return
    }

    if (trimmedDraft.length > 80) {
      setError("Use 80 characters or fewer.")
      return
    }

    setSavedNote(trimmedDraft)
    setDraft("")
    setError("")
  }

  function editSavedNote() {
    setDraft(savedNote)
    setError("")
  }

  function cancelEdit() {
    setDraft("")
    setError("")
  }

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label htmlFor="trainer-note" className="block text-sm font-medium text-slate-700">
            Trainer note draft
          </label>
          <textarea
            id="trainer-note"
            rows={3}
            className="block w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 aria-invalid:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            value={draft}
            onChange={event => setDraft(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "note-error note-count" : "note-count"}
          />
          {error && <p id="note-error" role="alert" className="text-sm text-red-700">{error}</p>}
          <p id="note-count" className="text-sm text-slate-600">
            {trimmedDraft.length} / 80 characters
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-md bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Save note
          </button>
          {(savedNote || draft || error) && (
            <button type="button" className={secondaryButtonClass} onClick={cancelEdit}>
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <p role="status" className="wrap-anywhere whitespace-pre-wrap rounded-md border border-emerald-200 bg-emerald-50 p-3 text-emerald-950">
        <strong>Saved note:</strong> {savedNote || "None yet"}
      </p>
      {savedNote && (
        <button type="button" className={secondaryButtonClass} onClick={editSavedNote}>
          Edit saved note
        </button>
      )}
    </div>
  )
}
