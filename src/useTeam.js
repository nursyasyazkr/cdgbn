import { useState } from "react"

export default function useTeam() {
  const [teamIds, setTeamIds] = useState([])

  function toggleMember(id) {
    setTeamIds(current =>
      current.includes(id)
        ? current.filter(memberId => memberId !== id)
        : [...current, id]
    )
  }

  function clearTeam() {
    setTeamIds([])
  }

  return { teamIds, toggleMember, clearTeam }
}
