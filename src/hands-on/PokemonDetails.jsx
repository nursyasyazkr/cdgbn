import { useEffect, useState } from "react"

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon"

function readFacts(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (
      saved &&
      Number.isFinite(saved.height) &&
      Number.isFinite(saved.weight) &&
      typeof saved.primaryType === "string" &&
      typeof saved.fetchedAt === "string" &&
      Number.isFinite(Date.parse(saved.fetchedAt))
    ) {
      return saved
    }
  } catch {
    // Missing or unreadable storage works like an empty cache.
  }
  return null
}

export default function PokemonDetails({ id }) {
  const storageKey = `pokedex-facts-${id}`
  const [facts, setFacts] = useState(() => readFacts(storageKey))
  const [attempt, setAttempt] = useState(facts ? 0 : 1)
  const [loading, setLoading] = useState(!facts)
  const [isLive, setIsLive] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (attempt === 0) return
    let ignore = false

    async function loadDetails() {
      try {
        const response = await fetch(`${ENDPOINT}/${id}/`, { cache: "no-store" })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)

        const data = await response.json()
        const primaryType = data.types?.[0]?.type?.name
        if (!Number.isFinite(data.height) || !Number.isFinite(data.weight) || typeof primaryType !== "string") {
          throw new Error("Invalid Pokémon details.")
        }

        if (ignore) return
        const nextFacts = {
          height: data.height / 10,
          weight: data.weight / 10,
          primaryType,
          fetchedAt: new Date().toISOString(),
        }
        setFacts(nextFacts)
        setIsLive(true)
        try {
          localStorage.setItem(storageKey, JSON.stringify(nextFacts))
        } catch {
          // Live facts can still display when storage is unavailable.
        }
      } catch {
        if (!ignore) {
          setError("Could not load Pokémon details.")
          setIsLive(false)
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadDetails()
    return () => { ignore = true }
  }, [id, attempt, storageKey])

  function refreshFacts() {
    setError("")
    setLoading(true)
    setAttempt(previous => previous + 1)
  }

  return (
    <div className="space-y-2 text-sm">
      {facts && (
        <div className="space-y-2 rounded-md bg-slate-100 p-3">
          <p className="font-semibold text-emerald-900">{isLive ? "Live" : "Saved copy"}</p>
          <dl className="grid grid-cols-2 gap-2">
            <div><dt className="font-medium">Height</dt><dd>{facts.height} m</dd></div>
            <div><dt className="font-medium">Weight</dt><dd>{facts.weight} kg</dd></div>
            <div><dt className="font-medium">Primary type</dt><dd>{facts.primaryType}</dd></div>
          </dl>
          <p className="text-slate-600">
            Last fetched: <time dateTime={facts.fetchedAt}>{new Date(facts.fetchedAt).toLocaleString()}</time>
          </p>
        </div>
      )}
      {loading && <p role="status" className="text-slate-600">{facts ? "Refreshing Pokémon facts…" : "Loading Pokémon details…"}</p>}
      {error && (
        <p role="alert" className="text-red-700">
          {facts ? "Could not refresh Pokémon facts. Showing the last saved copy." : error}
        </p>
      )}
      {(facts || error) && (
        <button
          type="button"
          disabled={loading}
          onClick={refreshFacts}
          className="rounded-md border border-slate-300 bg-white px-3 py-2 font-medium disabled:opacity-50"
        >
          {error ? "Try again" : "Refresh facts"}
        </button>
      )}
    </div>
  )
}
