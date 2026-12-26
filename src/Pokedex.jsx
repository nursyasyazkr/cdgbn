import { useState } from "react"
import PokemonCard from "./PokemonCard.jsx"
import Header from "./Header.jsx"
import Footer from "./Footer.jsx"
import Section from "./Section.jsx"
import pokemonList from "./pokemonList.js"
import rowletIcon from "./rowletIcon.js"

const pokemonTypes = ["Bug", "Electric", "Fire", "Flying", "Grass", "Normal", "Water"]
const fieldClass = "w-full rounded-lg border-2 border-rowlet-tan bg-white px-3 py-2 text-rowlet-bark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rowlet-orange"

export default function Pokedex({ children, Details, teamIds, onTeamToggle, teamSummary, captainId, teamLocked, search, setSearch, selectedType, setSelectedType }) {
  const [openPokemonId, setOpenPokemonId] = useState(null)

  const searchText = search.trim().toLowerCase()
  const matchingPokemon = pokemonList.filter(pokemon => {
    const matchesSearch = pokemon.name.toLowerCase().includes(searchText)
    const matchesType = selectedType === "" || pokemon.type.split(" / ").includes(selectedType)
    return matchesSearch && matchesType
  })

  function clearFilters() {
    setSearch("")
    setSelectedType("")
  }

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-4 text-rowlet-bark sm:px-6">      <Header />
      <div id="roster">
        <Section title="Pokémon Roster">
          <div className="grid gap-3 sm:grid-cols-[2fr_1fr_auto] sm:items-end">
            <label className="grid gap-1 text-sm font-medium">
              Search by name
              <input
                type="search"
                className={fieldClass}
                value={search}
                onChange={event => setSearch(event.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm font-medium">
              Pokémon type
              <select
                className={fieldClass}
                value={selectedType}
                onChange={event => setSelectedType(event.target.value)}
              >
                <option value="">All Types</option>
                {pokemonTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>
            <button type="button" className="rounded-lg border-2 border-rowlet-orange bg-white px-4 py-2 text-sm font-semibold text-rowlet-orange hover:bg-rowlet-peach" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>

          {teamSummary}
          <p role="status" className="text-sm">
            {matchingPokemon.length} Pokémon found
          </p>
          {matchingPokemon.length === 0 ? (
            <p className="rounded-2xl border-2 border-rowlet-tan bg-rowlet-cream p-4">
              No Pokémon match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
              {matchingPokemon.map(pokemon => (
                <PokemonCard
                  key={pokemon.id}
                  pokemon={pokemon}
                  selected={teamIds.includes(pokemon.id)}
                  onTeamToggle={onTeamToggle}
                  isCaptain={captainId === pokemon.id}
                  teamLocked={teamLocked}
                  Details={Details}
                  open={openPokemonId === pokemon.id}
                  onToggle={() => setOpenPokemonId(openId => openId === pokemon.id ? null : pokemon.id)}
                />
              ))}
            </div>
          )}
        </Section>
      </div>
      {children}
      <Section title="Trainer’s Guide">
        <div className="flex flex-wrap items-center gap-6 rounded-2xl bg-rowlet-peach p-4">
          <img src={rowletIcon} alt="" className="h-28 w-28 object-contain" />
          <ul className="list-disc space-y-2 pl-5">
            <li>Use Add to team or Remove from team to change your team.</li>
            <li>Open a Pokémon’s details to adjust its training level from 1 to 5.</li>
            <li>Use Reset level to return that Pokémon to level 1.</li>
          </ul>
        </div>
      </Section>
      <Footer />
    </main>
  );
}