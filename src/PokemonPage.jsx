import { Link, useLocation, useParams } from "react-router"
import PokemonDetails from "./PokemonDetails.jsx"

export default function PokemonPage({ roster, teamIds, onTeamToggle, teamLocked }) {
  const { id } = useParams()
  const location = useLocation()
  const pokemon = roster.find((item) => String(item.id) === id)

  if (!pokemon) {
    return <MissingPage title="Pokémon not found" />
  }

  const index = roster.indexOf(pokemon)
  const previous = roster[index - 1]
  const next = roster[index + 1]
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 text-rowlet-bark sm:px-6"> <title>{`${pokemon.name} | Pokédex`}</title>
      <Link
        to="/"
        className="inline-block rounded-lg bg-rowlet-orange px-4 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rowlet-orange"
      >
        ← Back to roster
      </Link>

      {location.state?.fromTeam && (
        <Link to="/team" className="ml-3 underline underline-offset-4">Back to team</Link>
        )}

      <article className="mt-5 grid gap-6 rounded-2xl border-2 border-rowlet-tan bg-white p-5 sm:p-8 md:grid-cols-2">
        <div className="flex items-center justify-center overflow-hidden rounded-xl bg-rowlet-cream p-6">
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
            alt=""
            className="h-64 w-64 scale-150 object-contain [image-rendering:pixelated]"
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-rowlet-peach px-3 py-1 text-sm">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
            <span className="rounded-full bg-rowlet-tan px-3 py-1 text-sm">
              {pokemon.type}
            </span>
          </div>

          <h1 className="text-4xl">{pokemon.name}</h1>
          <p>{pokemon.description}</p>

          <button
            type="button"
            disabled={teamLocked || (teamIds.length >= 6 && !teamIds.includes(pokemon.id))}
            onClick={() => onTeamToggle(pokemon.id)}
            className="cursor-pointer rounded-lg bg-rowlet-orange px-4 py-2 text-sm font-semibold text-white disabled:cursor-default disabled:opacity-50"
          >
            {teamIds.includes(pokemon.id) ? "Remove from team" : teamIds.length >= 6 ? "Team is full" : "Add to team"}
          </button>
          <PokemonDetails key={pokemon.id} id={pokemon.id} />
        </div>
      </article>
        <div className="mt-5 flex justify-between">
            {previous ? (
                <Link to={`/pokemon/${previous.id}`} state={location.state}>← Previous: {previous.name}</Link>
            ) : <span />}
            {next && (
                <Link to={`/pokemon/${next.id}`} state={location.state}>Next: {next.name} →</Link>
            )}
        </div>
    </main>
  )
}

export function MissingPage({ title }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 text-rowlet-bark sm:px-6">
      <section className="space-y-4 rounded-2xl bg-rowlet-tan p-8">
        <h1 className="text-4xl">{title}</h1>
        <p>Head back to the roster to keep browsing.</p>
        <Link
          to="/"
          className="inline-block rounded-lg bg-rowlet-orange px-4 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rowlet-orange"
        >
          ← Back to roster
        </Link>
      </section>
    </main>
  )
}