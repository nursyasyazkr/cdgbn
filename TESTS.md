**HOOK CALL THAT OWNS THE TEAM:**
`const {
    teamIds, captainId, pendingId,
    toggleMember, removeMember, makeCaptain, clearTeam, cancelReplacement, replaceMember,
  } = useTeam()` in `App.jsx`.
  
It is called once in App and App passes the team to the cards and summary, so they always agree.



**ACTIONS AND RESULTS:**

1. **Action:** Added Bulbasaur, Charmander and Squirtle.
   **Observed result:** All three joined the team. The count says 3 of 3.

2. **Action:** Tried adding Eevee, then clicked Cancel.
   **Observed result:** The team stayed Bulbasaur, Charmander and Squirtle.

3. **Action:** Made Charmander captain, then made Bulbasaur captain.
   **Observed result:** Bulbasaur is captain.

4. **Action:** Tried adding Eevee again and replaced Bulbasaur.
   **Observed result:** The team is Eevee, Charmander and Squirtle. There is no captain.

5. **Action:** Made Squirtle captain, filtered to Fire, then reloaded the page.
   **Observed result:** The team is still Eevee, Charmander and Squirtle. Squirtle is still captain.

6. **Action:** Removed Squirtle, cleared the team, then reloaded the page.
   **Observed result:** There was no captain after removing Squirtle. The team stayed empty after the reload.

7. **Action:** Changed the saved team to broken JSON, then reloaded the page.
   **Observed result:** The team was empty. I could still add Pokémon.

8. **Action:** Saved a list with duplicate and unknown IDs, then reloaded the page.
   **Observed result:** The team is Bulbasaur, Charmander and Squirtle. There is no captain.