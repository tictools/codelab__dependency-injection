import { DragonTypes, type Dragon } from '../dragon.model'
import { InMemoryDragonRepository } from './inMemoryDragonRepository'

describe('InMemoryDragonRepository', () => {
  let repo: InMemoryDragonRepository

  beforeEach(() => {
    repo = new InMemoryDragonRepository()
  })

  it('should create a dragon and assign an id', async () => {
    const formData = new FormData()

    formData.append('name', 'Smaug')
    formData.append('age', '100')
    formData.append('type', DragonTypes.FIRE)

    const dragon = await repo.createDragon(formData)

    expect(dragon.id).toBe('1')
    expect(dragon.name).toBe('Smaug')
    expect(dragon.age).toBe(100)
    expect(dragon.type).toBe('FIRE')
  })

  it('should find a dragon by id', async () => {
    const formData = new FormData()

    formData.append('name', 'Toothless')
    formData.append('age', '7')
    formData.append('type', DragonTypes.GOLD)

    const created = (await repo.createDragon(formData)) as Dragon
    const found = await repo.findDragonById(created.id!)

    expect(found).toEqual(created)
  })

  it('should reject when dragon not found', async () => {
    await expect(repo.findDragonById('999')).rejects.toBe('404 dragon not found')
  })

  it('should delete all dragons', async () => {
    const formData = new FormData()

    formData.append('name', 'Norbert')
    formData.append('age', '3')
    formData.append('color', 'green')

    await repo.createDragon(formData)
    await repo.deleteAll()

    await expect(repo.findDragonById('1')).rejects.toBe('404 dragon not found')
  })
})
