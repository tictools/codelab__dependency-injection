import { DragonTypes } from './dragon.model'
import { DragonMotherBuilder } from './dragon.mother'

describe('DragonMotherBuilder', () => {
  it('should create a default dragon', () => {
    const dragon = new DragonMotherBuilder().create()

    expect(dragon).toEqual({
      id: '1',
      name: 'Smaug',
      type: DragonTypes.FIRE,
      age: 120
    })
  })

  it('should override id', () => {
    const dragon = new DragonMotherBuilder().withId('99').create()
    expect(dragon.id).toBe('99')
  })

  it('should override name', () => {
    const dragon = new DragonMotherBuilder().withName('Sheron').create()
    expect(dragon.name).toBe('Sheron')
  })

  it('should override type', () => {
    const dragon = new DragonMotherBuilder().withType(DragonTypes.ICE).create()
    expect(dragon.type).toBe(DragonTypes.ICE)
  })

  it('should override age', () => {
    const dragon = new DragonMotherBuilder().withAge(999).create()
    expect(dragon.age).toBe(999)
  })

  it('should override multiple fields', () => {
    const dragon = new DragonMotherBuilder()
      .withId('42')
      .withName('Alduin')
      .withType(DragonTypes.GOLD)
      .withAge(300)
      .create()

    expect(dragon).toEqual({
      id: '42',
      name: 'Alduin',
      type: DragonTypes.GOLD,
      age: 300
    })
  })
})
