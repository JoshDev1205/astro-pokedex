<template>
  <Card
    class="bg-gradient-card border-border/50 hover:shadow-glow cursor-pointer transition-all duration-300 hover:scale-105 hover:border-primary/50"
  >
    <CardContent class="p-4">
      <div class="flex flex-col items-center space-y-3">
        <div class="text-sm text-muted-foreground font-mono">
          #{{ pokemon?.id.toString().padStart(3, '0') }}
        </div>

        <div class="w-24 h-24 bg-muted/30 rounded-full flex items-center justify-center">
          <img
            :src="pokemon?.sprite"
            :alt="pokemon?.name"
            class="w-20 h-20 object-contain filter drop-shadow-sm"
          />
        </div>

        <h3 class="font-semibold text-lg capitalize text-foreground">{{ pokemon?.name }}</h3>

        <div class="flex gap-1 flex-wrap justify-center">
          <Badge
            v-for="type in pokemon?.types"
            :key="type"
            :class="`${typeColors[type]} text-white text-xs px-2 py-1 capitalize`"
          >
            {{ type }}
          </Badge>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs text-muted-foreground w-full">
          <div class="text-center">
            <div class="font-medium">Height</div>
            <div>{{ (pokemon?.height || 10 / 10).toFixed(1) }}m</div>
          </div>
          <div class="text-center">
            <div class="font-medium">Weight</div>
            <div>{{ (pokemon?.weight || 10 / 10).toFixed(1) }}kg</div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Badge } from '../ui/badge'
import { Card, CardContent } from '../ui/card'

interface Props {
  pokemon: Pokemon
}

const typeColors: Record<string, string> = {
  normal: 'bg-gray-400',
  fighting: 'bg-red-700',
  flying: 'bg-indigo-400',
  poison: 'bg-purple-500',
  ground: 'bg-yellow-600',
  rock: 'bg-yellow-800',
  bug: 'bg-green-400',
  ghost: 'bg-purple-700',
  steel: 'bg-gray-500',
  fire: 'bg-pokemon-red',
  water: 'bg-pokemon-blue',
  grass: 'bg-pokemon-green',
  electric: 'bg-pokemon-yellow',
  psychic: 'bg-pokemon-purple',
  ice: 'bg-cyan-300',
  dragon: 'bg-indigo-700',
  dark: 'bg-gray-800',
  fairy: 'bg-pink-300',
}

defineProps<Props>()
</script>
