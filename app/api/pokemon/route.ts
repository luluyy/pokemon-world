import { NextResponse } from 'next/server'
import { getPokemonList } from '@/app/server/actions/pokemon'

export async function GET() {
  try {
    const pokemons = await getPokemonList()
    return NextResponse.json(pokemons)
  } catch (error) {
    console.error('Error fetching Pokemon list:', error)
    return NextResponse.json({ error: 'Failed to fetch Pokemon' }, { status: 500 })
  }
}

