<template>
  <Dialog
    :open="isOpen"
    @update:open="$emit('close')"
  >
    <DialogContent class="max-w-md bg-gradient-card border-border/50">
      <DialogHeader>
        <DialogTitle class="text-center text-2xl font-bold capitalize text-foreground">
          {{ pokemon?.name }}
        </DialogTitle>
      </DialogHeader>

      <div class="space-y-6">
        <div class="flex flex-col items-center space-y-4">
          <div class="text-lg text-muted-foreground font-mono">
            #{{ pokemon?.id.toString().padStart(3, '0') }}
          </div>

          <div class="w-32 h-32 bg-muted/30 rounded-full flex items-center justify-center">
            <img
              :src="pokemon?.sprite"
              :alt="pokemon?.name"
              class="w-28 h-28 object-contain filter drop-shadow-lg"
            />
          </div>

          <div class="flex gap-2 flex-wrap justify-center">
            <Badge
              v-for="type in pokemon?.types"
              :key="type"
              :class="`${typeColors[type]} text-white px-3 py-1 capitalize`"
            >
              {{ type }}
            </Badge>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 text-center">
          <div class="bg-muted/20 rounded-lg p-3">
            <div class="text-sm text-muted-foreground">Height</div>
            <div class="text-lg font-semibold">{{ (pokemon?.height || 10 / 10).toFixed(1) }}m</div>
          </div>
          <div class="bg-muted/20 rounded-lg p-3">
            <div class="text-sm text-muted-foreground">Weight</div>
            <div class="text-lg font-semibold">{{ (pokemon?.weight || 10 / 10).toFixed(1) }}kg</div>
          </div>
        </div>

        <div class="space-y-3">
          <h4 class="font-semibold text-lg text-foreground">Base Stats</h4>

          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-sm font-medium">HP</span>
              <span class="text-sm font-mono">{{ pokemon?.stats.hp }}</span>
            </div>
            <Progress
              :model-value="pokemon?.stats?.hp || 0 / 255"
              class="h-2"
            />

            <div class="flex justify-between items-center">
              <span class="text-sm font-medium">Attack</span>
              <span class="text-sm font-mono">{{ pokemon?.stats?.attack }}</span>
            </div>
            <Progress
              :model-value="pokemon?.stats?.attack || 0"
              class="h-2"
            />

            <div class="flex justify-between items-center">
              <span class="text-sm font-medium">Defense</span>
              <span class="text-sm font-mono">{{ pokemon?.stats?.defense }}</span>
            </div>
            <Progress
              :model-value="pokemon?.stats?.defense || 0"
              class="h-2"
            />

            <div class="flex justify-between items-center">
              <span class="text-sm font-medium">Speed</span>
              <span class="text-sm font-mono">{{ pokemon?.stats?.speed }}</span>
            </div>
            <Progress
              :model-value="pokemon?.stats?.speed || 0"
              class="h-2"
            />
          </div>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'

interface Props {
  pokemon?: Pokemon | null
  isOpen?: boolean
  onClose: () => void
}

const props = defineProps<Props>()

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
</script>
