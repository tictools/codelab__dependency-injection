import type { Dragon, DragonRespository } from '../dragon.model'

export class RestDragonRepository implements DragonRespository {
  readonly #API_URL = '/api/dragons'

  async createDragon(dragonFormData: FormData): Promise<Dragon> {
    const response = await fetch(this.#API_URL, {
      method: 'POST',
      body: dragonFormData
    })

    if (!response.ok) {
      throw new Error('Failed to create dragon')
    }

    const createdDragon: Dragon = await response.json()
    return createdDragon
  }

  async findDragonById(id: string): Promise<Dragon> {
    const response = await fetch(`${this.#API_URL}/${id}`)

    if (!response.ok) {
      throw new Error('Dragon not found')
    }

    const foundDragon: Dragon = await response.json()
    return foundDragon
  }
}
