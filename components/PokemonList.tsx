'use client'

import { useState, useMemo, useEffect } from 'react'
import Image from 'next/image'
import { Button, Card, Typography } from 'antd'
import { Pokemon, PokemonType } from '@/lib/types'
import { POKEMON_TYPES } from '@/lib/pokemonData'

const { Title } = Typography

const ITEMS_PER_PAGE = 24

interface PokemonListProps {
  initialPokemons: Pokemon[]
}

export default function PokemonList({ initialPokemons }: PokemonListProps) {
  const [selectedTypes, setSelectedTypes] = useState<PokemonType[]>([])
  const [currentPage, setCurrentPage] = useState(1)

  // Filter Pokemon by selected types
  const filteredPokemons = useMemo(() => {
    if (selectedTypes.length === 0) {
      return initialPokemons
    }
    return initialPokemons.filter(pokemon => 
      selectedTypes.some(type => pokemon.types.includes(type))
    )
  }, [initialPokemons, selectedTypes])

  // Calculate total pages
  const totalPages = Math.ceil(filteredPokemons.length / ITEMS_PER_PAGE)

  // Get current page data
  const paginatedPokemons = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    return filteredPokemons.slice(startIndex, endIndex)
  }, [filteredPokemons, currentPage])

  // Reset to first page when filter changes
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedTypes])

  const toggleType = (type: PokemonType) => {
    setSelectedTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <Title level={1} className="text-center">
        Welcome to Pokemon world
      </Title>
      
      <div className="text-center mb-6 text-lg font-semibold">
        Total: {filteredPokemons.length}
      </div>

      {/* Type filters */}
      <div className="mb-8">
        <div className="text-sm font-semibold mb-3 text-gray-700">Types:</div>
        <div className="flex flex-wrap gap-2">
          {POKEMON_TYPES.map(type => {
            const isSelected = selectedTypes.includes(type)
            return (
              <Button
                key={type}
                type={isSelected ? 'primary' : 'default'}
                onClick={() => toggleType(type)}
                className="capitalize"
                style={isSelected ? {} : { backgroundColor: 'white' }}
              >
                {type}
              </Button>
            )
          })}
        </div>
      </div>

      {/* Pokemon cards grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mb-6">
        {paginatedPokemons.map(pokemon => (
          <Card
            key={pokemon.id}
            hoverable
            className="text-center border border-gray-200"
          >
            <div className="font-semibold mb-2 capitalize text-sm text-black">
              {pokemon.name}
            </div>
            <div className="mb-2 flex justify-center">
              <Image
                src={pokemon.imageUrl}
                alt={pokemon.name}
                width={80}
                height={80}
                className="object-contain"
                quality={75}
              />
            </div>
            <div className="text-xs text-gray-600">
              Number: {pokemon.number}
            </div>
          </Card>
        ))}
      </div>

      {filteredPokemons.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No matching Pokemon found
        </div>
      )}

      {/* Pagination buttons */}
      {filteredPokemons.length > 0 && (
        <div className="flex justify-center items-center gap-4 my-10">
          <Button
            type="primary"
            onClick={handlePrevious}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <span className="text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            type="primary"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </>
  )
}

