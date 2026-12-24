import Pokedex from "./Pokedex.jsx"
import PokemonDetails from "./PokemonDetails.jsx"
import Section from "./Section.jsx"
import TrainerNote from "./TrainerNote.jsx"
import useTeam from "./useTeam.js"

export default function App({ Details = PokemonDetails, children }) {
  const { teamIds, toggleMember } = useTeam()

  return (
    <Pokedex
      Details={Details}
      teamIds={teamIds}
      onTeamToggle={toggleMember}
      teamSummary={<p role="status" className="text-sm font-semibold text-rowlet-leaf">Team count: {teamIds.length}</p>}
    >
      {children ?? <Section title="Trainer note">
        <TrainerNote />
      </Section>}
    </Pokedex>
  )
}