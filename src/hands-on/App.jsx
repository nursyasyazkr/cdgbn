import { useState, useEffect } from "react"
import NavBar from "../NavBar.jsx"
import TeamPage from "../TeamPage.jsx"
import { Route, Routes } from "react-router"
import Pokedex from "../Pokedex.jsx"
import PokemonDetails from "./PokemonDetails.jsx"
import PokemonPage, { MissingPage } from "../PokemonPage.jsx"
import Section from "../Section.jsx"
import TrainerNote from "./TrainerNote.jsx"
import TeamSummary from "./TeamSummary.jsx"
import pokemonList from "../pokemonList.js"
import useTeam from "./useTeam.js"
import { fetchPokemonList, fetchAllTypes } from "../pokemonApi.js"


export default function App() {
  const {
    teamIds, captainId, pendingId,
    toggleMember, removeMember, makeCaptain, clearTeam, cancelReplacement, replaceMember,
  } = useTeam()

  const [search, setSearch] = useState("")
  const [selectedType, setSelectedType] = useState("")
  const [roster, setRoster] = useState(pokemonList)
  const [usingSample, setUsingSample] = useState(false)
  const [theme, setTheme] = useState(() => {
  const saved = localStorage.getItem("pokedex-theme")
    if (saved) return saved
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("pokedex-theme", theme)
  }, [theme])

  useEffect(() => {
  async function loadRoster() {
    try {
      const data = await fetchPokemonList()
      setRoster(data)
      const typesById = await fetchAllTypes()
      setRoster(data.map(pokemon => ({ ...pokemon, type: typesById[pokemon.id] })))
    } catch {
      setRoster(pokemonList)
      setUsingSample(true)
    }
  }
  loadRoster()
}, [])

  const members = teamIds.map(id => roster.find(pokemon => pokemon.id === id)).filter(pokemon => pokemon !== undefined)
  const pendingPokemon = roster.find(pokemon => pokemon.id === pendingId)

  const homePage = (
    <Pokedex
      Details={PokemonDetails}
      search={search}
      roster={roster}
      setSearch={setSearch}
      selectedType={selectedType}
      setSelectedType={setSelectedType}
      teamIds={teamIds}
      onTeamToggle={toggleMember}
      captainId={captainId}
      teamLocked={pendingId !== null}
      teamSummary={
        <TeamSummary
          members={members}
          captainId={captainId}
          pendingPokemon={pendingPokemon}
          onRemove={removeMember}
          onClear={clearTeam}
          onCaptain={makeCaptain}
          onReplace={replaceMember}
          onCancel={cancelReplacement}
        />
      }
    >
      <Section title="Pokémon Field Notebook">
        <TrainerNote roster={roster} members={members} />      </Section>
    </Pokedex>
  )

  return (
    <>
      <NavBar teamCount={teamIds.length} />
      <button
        type="button"
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="fixed right-4 bottom-4 z-50 cursor-pointer rounded-full border-2 border-rowlet-orange bg-white px-4 py-2 text-sm font-semibold text-rowlet-orange shadow-lg hover:bg-rowlet-peach"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
      {usingSample && (
        <p role="status" className="bg-rowlet-peach px-4 py-3 text-center text-sm font-semibold text-rowlet-bark">
          Live Pokémon data is unavailable. Showing the saved sample instead.
        </p>
      )}
      <Routes>
        <Route path="/" element={homePage} />
        <Route
          path="/team"
          element={<TeamPage members={members} captainId={captainId} onRemove={removeMember} teamLocked={pendingId !== null} />}
        />
        <Route path="/pokemon/:id" element={<PokemonPage roster={roster} teamIds={teamIds} onTeamToggle={toggleMember} teamLocked={pendingId !== null} />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes>
    </>
  )
}