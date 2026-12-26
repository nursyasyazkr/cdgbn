export function filterRoster(roster, query, type) {
  const search = query.trim().toLowerCase();
  return roster.filter((pokemon) => {
    const matchesName = pokemon.name.toLowerCase().includes(search);
    const matchesType = type === "All" || pokemon.type === type;
    return matchesName && matchesType;
  });
}
