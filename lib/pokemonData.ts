import { Pokemon, PokemonType } from './types'
 

/**
 * Fetch Pokemon list from API route (recommended for better performance)
 */
export async function fetchPokemonList(): Promise<Pokemon[]> {
  try {
    const response = await fetch('/api/pokemon', {
      cache: 'no-store' // Or use 'force-cache' to leverage caching
    })
    if (!response.ok) {
      throw new Error('Failed to fetch Pokemon')
    }
    const data = await response.json()
    return data.map((p: any) => ({
      ...p,
      types: p.types.map((t: string) => t as PokemonType)
    }))
  } catch (error) {
    console.error('Error fetching Pokemon list:', error)
    return []
  }
}

/**
 * Get all available Pokemon types
 */
export const POKEMON_TYPES: PokemonType[] = [
  'normal',
  'fighting',
  'flying',
  'poison',
  'ground',
  'rock',
  'bug',
  'ghost',
  'steel',
  'fire',
  'water',
  'grass',
  'electric',
  'psychic',
  'ice',
  'dragon',
  'dark',
  'fairy',
  'stellar',
  'unknown',
]

