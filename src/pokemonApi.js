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

