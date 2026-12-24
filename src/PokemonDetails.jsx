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

  return (
    <dl className="grid grid-cols-2 gap-2 rounded-md bg-slate-100 p-3 text-sm">
      <div><dt className="font-medium">Height</dt><dd>{data.height / 10} m</dd></div>
      <div><dt className="font-medium">Weight</dt><dd>{data.weight / 10} kg</dd></div>
      <div><dt className="font-medium">Primary type</dt><dd>{data.types[0].type.name}</dd></div>
    </dl>
  )
}
