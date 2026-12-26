import { useEffect, useState } from "react"

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon"

export default function PokemonDetails({ id }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadDetails() {
      try {
        const response = await fetch(`${ENDPOINT}/${id}/`, { cache: "no-store" })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const result = await response.json()
        if (!ignore) setData(result)
      } catch {
        if (!ignore) setError("Could not load Pokémon details.")
      }
    }

    loadDetails()
    return () => { ignore = true }
  }, [id, attempt])

  function retry() {
    setError("")
    setData(null)
    setAttempt(previous => previous + 1)
  }

  if (error) {
    return (
      <div className="space-y-2">
        <p role="alert" className="text-sm text-red-700">{error}</p>
        <button type="button" onClick={retry} className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium">
          Try again
        </button>
      </div>
    )
  }

  if (!data) return <p role="status" className="text-sm text-slate-600">Loading Pokémon details…</p>

  let total = 0
  for (const entry of data.stats) {
    total += entry.base_stat
  }

  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-2 rounded-md bg-slate-100 p-3 text-sm">
        <div><dt className="font-medium">Height</dt><dd>{data.height / 10} m</dd></div>
        <div><dt className="font-medium">Weight</dt><dd>{data.weight / 10} kg</dd></div>
        <div><dt className="font-medium">Primary type</dt><dd>{data.types[0].type.name}</dd></div>
        <div><dt className="font-medium">Abilities</dt><dd>{data.abilities.map(entry => entry.ability.name).join(", ")}</dd></div>
      </dl>

      <section className="space-y-2 text-sm">
        <h2 className="text-lg font-semibold">Base stats</h2>
        {data.stats.map(entry => (
          <div key={entry.stat.name}>
            <p className="flex justify-between">
              <span className="capitalize">{entry.stat.name.replace("-", " ")}</span>
              <span>{entry.base_stat}</span>
            </p>
            <div aria-hidden="true" className="h-2 rounded-full bg-slate-200">
              <div
                className="h-2 rounded-full bg-rowlet-orange"
                style={{ width: `${entry.base_stat / 255 * 100}%` }}
              />
            </div>
          </div>
        ))}
        <p className="flex justify-between font-semibold"><span>Total</span><span>{total}</span></p>
      </section>
    </div>
  )
}