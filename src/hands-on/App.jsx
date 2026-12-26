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

  useEffect(() => {
  async function loadRoster() {
    const data = await fetchPokemonList()
    setRoster(data)
    const typesById = await fetchAllTypes()
    setRoster(data.map(pokemon => ({ ...pokemon, type: typesById[pokemon.id] })))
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
        <TrainerNote />
      </Section>
    </Pokedex>
  )

  return (
    <>
      <NavBar teamCount={teamIds.length} />
      <Routes>
        <Route path="/" element={homePage} />
        <Route
          path="/team"
          element={<TeamPage members={members} captainId={captainId} onRemove={removeMember} teamLocked={pendingId !== null} />}
        />
        <Route path="/pokemon/:id" element={<PokemonPage roster={roster} />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />
      </Routes>
    </>
  )
}