import { injectorService } from '../services/dependency-injector/injector.service'
import { DragonApiService } from './dragon.api.service'
import { createListeners, createUI } from './dragon.component'
import { type Dragon } from './dragon.model'
import { DragonMotherBuilder } from './dragon.mother'
import { InMemoryDragonRepository } from './repositories/InMemoryDragonRepository'

describe('Given a Dragon Component,', () => {
  const renderTestDragon = (dragon?: Dragon) => {
    const element = createUI(dragon)
    document.body.appendChild(element)
  }

  const dragonMock: Dragon = new DragonMotherBuilder().create()

  it('should render empty dragon form when no initial dragon', () => {
    renderTestDragon()

    const dragonName: HTMLInputElement | null = document.querySelector('#name')

    expect(dragonName?.value).toBe('')
  })

  it('should not render any dragon detail', () => {
    renderTestDragon()

    const dragonDetail: HTMLDivElement | null = document.querySelector('.dragon-detail')

    expect(dragonDetail).toBeNull()
  })

  it('should render the given initial dragon', () => {
    renderTestDragon(dragonMock)

    const dragonName: HTMLElement | null = document.querySelector('.dragon-detail > h2')

    expect(document.querySelectorAll('.dragon-detail')).toHaveLength(1)
    expect(dragonName?.textContent).toBe(dragonMock.name)
  })

  describe('When applying listeners', () => {
    const dragonRepository = new InMemoryDragonRepository()

    beforeEach(() => {
      injectorService.addProviders({ dragonRepository })
      renderTestDragon()
      createListeners()
    })

    afterEach(async () => {
      await DragonApiService.deleteAll()
    })

    it('should create a dragon', async () => {
      const form = document.querySelector<HTMLFormElement>('#dragon-form')!
      const nameInput = form.querySelector<HTMLInputElement>("input[name='name']")!
      const typeInput = form.querySelector<HTMLSelectElement>("select[name='type']")!
      const ageInput = form.querySelector<HTMLInputElement>("input[name='age']")!

      nameInput.value = dragonMock.name
      typeInput.value = dragonMock.type
      ageInput.value = dragonMock.age.toString()

      form.dispatchEvent(new Event('submit', { bubbles: true }))

      const createdDragon = await dragonRepository.findDragonById('1')

      expect(createdDragon).toBeDefined()
      expect(createdDragon).toEqual(dragonMock)
    })
  })
})
