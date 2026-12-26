import { Link } from "react-router";
import { useState } from "react";


const typeStyles = [
  {
    type: "Fire",
    text: "text-orange-600",
    badge: "bg-orange-100 text-orange-600"
  },
  {
    type: "Water",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-600"
  },
  {
    type: "Electric",
    text: "text-yellow-600",
    badge: "bg-yellow-100 text-black"
  },
  {
    type: "Grass",
    badge: "bg-green-100 text-green-900"
  },
  {
    type: "Bug",
    badge: "bg-green-100 text-green-900"
  }
]

const baseButton = "grow rounded-lg border-2 px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rowlet-orange disabled:opacity-50"
const buttonClass = `${baseButton} border-rowlet-tan bg-white text-rowlet-bark enabled:hover:bg-rowlet-cream`

export default function PokemonCard({ pokemon, open, onToggle, Details, selected, onTeamToggle, isCaptain, teamLocked }) {
  const [trainingLevel, setTrainingLevel] = useState(1)

  const cardColor = selected
    ? "border-rowlet-leaf bg-rowlet-mint"
    : "border-rowlet-tan bg-white"

  const teamButtonColor = selected
    ? "border-rowlet-leaf bg-white text-rowlet-leaf"
    : "border-rowlet-orange bg-rowlet-orange text-white"

  const matchedStyle = typeStyles.find((style) => style.type === pokemon.type)

  return (
    <article className={`rounded-2xl border-2 p-4 ${cardColor}`}>
      <div className="flex items-center gap-4">
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
          alt={pokemon.name}
          className="h-24 w-24 rounded-xl bg-rowlet-cream"
        />
        <div>
          <h3 className={`text-xl font-bold ${matchedStyle?.text ?? ""}`}><Link to={`/pokemon/${pokemon.id}`} className="hover:underline">{pokemon.name}</Link></h3>
          <span className={`mt-1 inline-block rounded-full px-2 py-1 text-xs ${
              matchedStyle?.badge ?? "bg-rowlet-tan text-rowlet-bark"
            }`}>
            {pokemon.type}
          </span>
          {isCaptain && (
            <span className="ml-2 inline-block rounded-full bg-rowlet-orange px-2 py-1 text-xs font-medium text-white">
              Captain
            </span>
          )}
          <p className="mt-2 text-sm">
            {selected ? "On your team" : "Not on your team"}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className={`${baseButton} ${teamButtonColor}`}
          aria-pressed={selected}
          disabled={teamLocked}
          onClick={() => onTeamToggle(pokemon.id)}
        >
          {selected ? "Remove from team" : "Add to team"}
        </button>
        <button
          type="button"
          className={buttonClass}
          aria-expanded={open}
          onClick={onToggle}
        >
          {open ? "Hide details" : "Show details"}
        </button>
      </div>

      {open && (
        <div className="mt-4 space-y-3 border-t border-rowlet-tan pt-3">
          <p>{pokemon.description}</p>
          {Details ? <Details key={pokemon.id} id={pokemon.id} /> : (
            <p className="text-sm">Live facts will appear here.</p>
          )}
          <p className="font-semibold" aria-live="polite">
            Training level {trainingLevel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={buttonClass}
              disabled={trainingLevel === 1}
              onClick={() => setTrainingLevel(level => Math.max(1, level - 1))}
            >
              −1
            </button>
            <button
              type="button"
              className={buttonClass}
              disabled={trainingLevel === 5}
              onClick={() => setTrainingLevel(level => Math.min(5, level + 1))}
            >
              +1
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={() => setTrainingLevel(1)}
            >
              Reset level
            </button>
          </div>
        </div>
      )}
    </article>
  );
}