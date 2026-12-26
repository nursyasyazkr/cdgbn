import { Link } from "react-router"

export default function TeamPage({ members, captainId, onRemove, teamLocked }) {
  return (
    <main className="mx-auto max-w-4xl space-y-4 px-4 py-8 text-rowlet-bark sm:px-6"> <title>Team | Pokédex</title>
      <h1 className="text-4xl">Your team</h1>

      {members.length === 0 ? (
        <div className="space-y-3 rounded-2xl bg-rowlet-tan p-8">
          <p>Your team is empty. Pick some Pokémon from the roster!</p>
          <Link to="/" className="underline underline-offset-4">Go to roster</Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {members.map(pokemon => (
            <li key={pokemon.id} className="flex items-center justify-between rounded-2xl border-2 border-rowlet-tan bg-white p-4">
              <div className="flex items-center gap-3">
                <Link
                    to={`/pokemon/${pokemon.id}`}
                    state={{ fromTeam: true }}
                    className="text-xl underline underline-offset-4"
                >
                    {pokemon.name}
                </Link>
                {captainId === pokemon.id && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-900">
                    Captain
                    </span>
                )}
              </div>
              <button
                type="button"
                disabled={teamLocked}
                onClick={() => onRemove(pokemon.id)}
                className="rounded-lg bg-rowlet-orange px-4 py-2 text-white disabled:opacity-50"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}