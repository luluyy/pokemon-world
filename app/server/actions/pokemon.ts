'use server'

import { Pokemon, PokemonType } from '@/lib/types'

interface PokeAPIListResponse {
  count: number
  next: string | null
  previous: string | null
  results: Array<{
    name: string
    url: string
  }>
}

interface PokeAPIDetailResponse {
  id: number
  name: string
  types: Array<{
    slot: number
    type: {
      name: string
      url: string
    }
  }>
  sprites: {
    front_default: string | null
    other?: {
      'official-artwork'?: {
        front_default: string | null
      }
    }
  }
}

/**
 * Server Action: Fetch Pokemon list
 * Used in Server Components for SSR
 */
export async function getPokemonList(): Promise<Pokemon[]> {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=2000&offset=0', {
      next: { revalidate: 3600 } // Cache for 1 hour
    })
    const data: PokeAPIListResponse = await response.json()
    
    const pokemonPromises = data.results.map(async (pokemon) => {
      try {
        const detailResponse = await fetch(pokemon.url, {
          next: { revalidate: 3600 }
        })
        const detail: PokeAPIDetailResponse = await detailResponse.json()
        
        return {
          id: detail.id,
          name: detail.name,
          number: detail.id,
          types: detail.types.map(t => t.type.name) as PokemonType[],
          imageUrl: detail.sprites.front_default || ''
        }
      } catch (error) {
        console.error(`Error fetching ${pokemon.name}:`, error)
        return null
      }
    })
    
    const pokemons = (await Promise.all(pokemonPromises)).filter(Boolean) as Pokemon[]
    return pokemons
  } catch (error) {
    console.error('Error fetching Pokemon list:', error)
    return []
  }
}

