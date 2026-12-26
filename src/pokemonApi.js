export const typeNames = [
  "normal", "fire", "water", "electric", "grass", "ice",
  "fighting", "poison", "ground", "flying", "psychic", "bug",
  "rock", "ghost", "dragon", "dark", "steel", "fairy"
]

export async function fetchPokemonList() {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1025")
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data = await response.json()
    const list = []
    for (const pokemon of data.results) {
        const id = Number(pokemon.url.split("/")[6])
        list.push({ id: id, name: pokemon.name[0].toUpperCase() + pokemon.name.slice(1)})
    }
return list 
}

export async function fetchTypeIds(typeName) {
    const response = await fetch(`https://pokeapi.co/api/v2/type/${typeName}`)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data = await response.json()
    const list = []
    for (const entry of data.pokemon) {
        const id = Number(entry.pokemon.url.split("/")[6])
        list.push(id)
    }
return list 
}

export async function fetchAllTypes() {
  const typesById = {}
  for (const typeName of typeNames) {
    const ids = await fetchTypeIds(typeName)
    const label = typeName[0].toUpperCase() + typeName.slice(1)
    for (const id of ids) {
      if (typesById[id]) {
        typesById[id] = `${typesById[id]} / ${label}`
      } else {
        typesById[id] = label
      }
    }
  }
  return typesById
}