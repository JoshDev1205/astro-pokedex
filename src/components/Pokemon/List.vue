<template>
  <main class="container mx-auto px-4 py-8">
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      <PokemonCard
        v-for="pokemon in pokemons"
        :key="pokemon.id"
        :pokemon="pokemon"
        @click="() => (selectedPokemon = pokemon)"
      />
    </div>
  </main>
  <PokemonDetail
    :isOpen="!!selectedPokemon"
    :pokemon="selectedPokemon"
    @close="() => (selectedPokemon = null)"
  />
</template>

<script setup lang="ts">
import PokemonCard from './Card.vue'
import PokemonDetail from './Detail.vue'
import { ref } from 'vue'

interface Props {
  pokemons?: Pokemon[]
}

const selectedPokemon = ref<Pokemon | null>(null)

const props = defineProps<Props>()
</script>

<style lang="scss" scoped></style>
