import { useEffect, useState } from "react"
import pokemonList from "../pokemonList.js"

const TEAM_KEY = "pokedex-team-v1"
export const TEAM_LIMIT = 3
const emptyTeam = { teamIds: [], captainId: null, pendingId: null }

function isPokemonId(id) {
  return pokemonList.some(pokemon => pokemon.id === id)
}

function readTeam() {
  try {
    const saved = JSON.parse(localStorage.getItem(TEAM_KEY))
    if (!Array.isArray(saved?.teamIds)) return emptyTeam

    const teamIds = [...new Set(saved.teamIds.filter(isPokemonId))].slice(0, TEAM_LIMIT)
    return {
      teamIds,
      captainId: teamIds.includes(saved.captainId) ? saved.captainId : null,
      pendingId: null,
    }
  } catch {
    return emptyTeam
  }
}

function withoutMember(team, id) {
  return {
    ...team,
    teamIds: team.teamIds.filter(memberId => memberId !== id),
    captainId: team.captainId === id ? null : team.captainId,
  }
}

export default function useTeam() {
  const [team, setTeam] = useState(readTeam)
  const { teamIds, captainId, pendingId } = team

  useEffect(() => {
    try {
      localStorage.setItem(TEAM_KEY, JSON.stringify({ teamIds, captainId }))
    } catch {
      // The team still works while browser storage is unavailable.
    }
  }, [teamIds, captainId])

  function toggleMember(id) {
    setTeam(current => {
      if (current.pendingId !== null || !isPokemonId(id)) return current
      if (current.teamIds.includes(id)) return withoutMember(current, id)
      if (current.teamIds.length === TEAM_LIMIT) return { ...current, pendingId: id }
      return { ...current, teamIds: [...current.teamIds, id] }
    })
  }

  function removeMember(id) {
    setTeam(current => {
      if (current.pendingId !== null || !current.teamIds.includes(id)) return current
      return withoutMember(current, id)
    })
  }

  function makeCaptain(id) {
    setTeam(current => {
      if (current.pendingId !== null || !current.teamIds.includes(id)) return current
      return { ...current, captainId: id }
    })
  }

  function clearTeam() {
    setTeam(current => current.pendingId === null ? emptyTeam : current)
  }

  function cancelReplacement() {
    setTeam(current => ({ ...current, pendingId: null }))
  }

  function replaceMember(id) {
    setTeam(current => {
      if (current.pendingId === null || !current.teamIds.includes(id)) return current

      return {
        teamIds: current.teamIds.map(memberId => memberId === id ? current.pendingId : memberId),
        captainId: current.captainId === id ? null : current.captainId,
        pendingId: null,
      }
    })
  }

  return {
    teamIds, captainId, pendingId,
    toggleMember, removeMember, makeCaptain, clearTeam, cancelReplacement, replaceMember,
  }
}
