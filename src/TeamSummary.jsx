export default function TeamSummary({ members, onRemove, onClear }) {
  return (
    <section aria-label="Your team" className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
      <h3 className="text-lg font-bold">Your team</h3>
      <p role="status" className="text-sm">Team count: {members.length}</p>
      {members.length === 0 && <p className="text-sm text-slate-700">Your team is empty.</p>}

      {members.length > 0 && (
        <ul className="space-y-2">
          {members.map(pokemon => (
            <li key={pokemon.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-white p-2">
              <span className="font-medium">{pokemon.name}</span>
              <button
                type="button"
                onClick={() => onRemove(pokemon.id)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-100"
              >
                Remove {pokemon.name}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={onClear}
        disabled={members.length === 0}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium enabled:hover:bg-slate-100 disabled:opacity-50"
      >
        Clear team
      </button>
    </section>
  )
}
