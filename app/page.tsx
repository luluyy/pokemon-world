import { Suspense } from 'react'
import { Spin } from 'antd'
import PokemonList from '@/components/PokemonList'
import { getPokemonList } from '@/app/server/actions/pokemon'

export default async function Home() {
  // Fetch data on the server using Server Action
  const pokemons = await getPokemonList()

  return (
    <main className="w-full min-h-screen">
      <div className="flex flex-col gap-4 px-10 mx-auto">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <Spin size="large" />
          </div>
        }>
          <PokemonList initialPokemons={pokemons} />
        </Suspense>
      </div>
    </main>
  )
}
