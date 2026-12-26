import { TEAM_LIMIT } from "./useTeam.js"

const buttonClass = "rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium enabled:hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:opacity-50"

export default function TeamSummary({
  members, captainId, pendingPokemon, onRemove, onClear, onCaptain, onReplace, onCancel,
}) {
  const choosingReplacement = Boolean(pendingPokemon)

  return (
    <section aria-label="Your team" className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
      <h3 className="text-lg font-bold">Your team</h3>
      <p role="status" className="text-sm">Team count: {members.length} of {TEAM_LIMIT}</p>
      {members.length === 0 && <p className="text-sm text-slate-700">Your team is empty.</p>}

      {members.length > 0 && (
        <ol className="space-y-2">
          {members.map(pokemon => (
            <li key={pokemon.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-white p-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{pokemon.name}</span>
                {pokemon.id === captainId && (
                  <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-900">Captain</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={buttonClass}
                  aria-label={`Make ${pokemon.name} captain`}
                  disabled={choosingReplacement || pokemon.id === captainId}
                  onClick={() => onCaptain(pokemon.id)}
                >
                  Make captain
                </button>
                <button type="button" className={buttonClass} disabled={choosingReplacement} onClick={() => onRemove(pokemon.id)}>
                  Remove {pokemon.name}
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      {pendingPokemon && (
        <div role="group" aria-label="Replace a team member" className="space-y-2 rounded-md border border-amber-300 bg-amber-50 p-3">
          <p role="status" className="text-sm font-medium">
            {pendingPokemon.name} is waiting to join. Choose a team member to replace.
          </p>
          <div className="flex flex-wrap gap-2">
            {members.map(pokemon => (
              <button key={pokemon.id} type="button" className={buttonClass} onClick={() => onReplace(pokemon.id)}>
                Replace {pokemon.name}
              </button>
            ))}
            <button type="button" className={buttonClass} onClick={onCancel}>Cancel replacement</button>
          </div>
        </div>
      )}

      <button type="button" className={buttonClass} onClick={onClear} disabled={choosingReplacement || members.length === 0}>
        Clear team
      </button>
    </section>
  )
}
