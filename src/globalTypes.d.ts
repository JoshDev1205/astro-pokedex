declare global {
  interface Pokemon {
    id: number
    name: string
    types: string[]
    sprite: string
    height: number
    weight: number
    stats: {
      hp: number
      attack: number
      defense: number
      speed: number
    }
  }
}

export {}
