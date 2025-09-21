import { DragonTypes, type Dragon, type DragonRespository } from '../dragon.model'
import { DragonMotherBuilder } from '../dragon.mother'
import { RestDragonRepository } from './RestDragonRepository'

describe('RestDragonRepository', () => {
  let dragonRepository: DragonRespository

  const mockDragon: Dragon = new DragonMotherBuilder()
    .withId('1')
    .withName('Smaug')
    .withAge(100)
    .withType(DragonTypes.FIRE)
    .create()

  beforeEach(() => {
    global.fetch = jest.fn()
    dragonRepository = new RestDragonRepository()
  })

  afterEach(() => {
    jest.resetAllMocks()
  })

  describe('Given RestDragonRepository', () => {
    describe('createDragon', () => {
      it('should create a dragon and return it', async () => {
        ;(global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          json: async () => mockDragon
        })

        const formData = new FormData()
        formData.append('name', 'Smaug')
        formData.append('color', 'red')
        formData.append('age', '100')

        const result = await dragonRepository.createDragon(formData)

        expect(result).toEqual(mockDragon)
        expect(global.fetch).toHaveBeenCalledWith('/api/dragons', {
          method: 'POST',
          body: formData
        })
      })

      it('should throw an error if creation fails', async () => {
        ;(global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false
        })

        await expect(dragonRepository.createDragon(new FormData())).rejects.toThrow('Failed to create dragon')
      })
    })

    describe('findDragonById', () => {
      it('should find a dragon by id and return it', async () => {
        ;(global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          json: async () => mockDragon
        })

        const result = await dragonRepository.findDragonById('1')

        expect(result).toEqual(mockDragon)
        expect(global.fetch).toHaveBeenCalledWith('/api/dragons/1')
      })

      it('should throw an error if dragon is not found', async () => {
        ;(global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false
        })

        await expect(dragonRepository.findDragonById('2')).rejects.toThrow('Dragon not found')
      })
    })
  })
})
