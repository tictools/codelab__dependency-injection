import { DragonTypes } from '../dragon.model'
import { InMemoryDragonRepository } from './InMemoryDragonRepository'

describe('Given InMemoryDragonRepository', () => {
  let repository: InMemoryDragonRepository

  beforeEach(() => {
    repository = new InMemoryDragonRepository()
  })

  it('should create a dragon', async () => {
    const expectedDragon = { name: 'Smaug', age: 100, type: 'FIRE', id: '1' }

    const formData = new FormData()

    formData.append('name', 'Smaug')
    formData.append('age', '100')
    formData.append('type', DragonTypes.FIRE)

    const createdDragon = await repository.createDragon(formData)

    expect(createdDragon).toEqual(expectedDragon)
  })

  it('should reject promise if dragon does not exist', async () => {
    await expect(repository.findDragonById('1')).rejects.toBe('404 dragon not found')
  })

  it('should find a dragon by id', async () => {
    const expectedDragon = { name: 'Smaug', age: 100, type: 'FIRE', id: '1' }

    const formData = new FormData()

    formData.append('name', 'Smaug')
    formData.append('age', '100')
    formData.append('type', DragonTypes.FIRE)

    await repository.createDragon(formData)

    const foundDragon = await repository.findDragonById('1')

    expect(foundDragon).toEqual(expectedDragon)
  })

  it('should delete all dragons', async () => {
    const formData1 = new FormData()
    formData1.append('name', 'Smaug')
    formData1.append('age', '100')
    formData1.append('type', DragonTypes.FIRE)

    const formData2 = new FormData()
    formData2.append('name', 'Fafnir')
    formData2.append('age', '200')
    formData2.append('type', DragonTypes.FIRE)

    await repository.createDragon(formData1)
    await repository.createDragon(formData2)

    await repository.deleteAll()

    await expect(repository.findDragonById('1')).rejects.toBe('404 dragon not found')
    await expect(repository.findDragonById('2')).rejects.toBe('404 dragon not found')
  })
})
