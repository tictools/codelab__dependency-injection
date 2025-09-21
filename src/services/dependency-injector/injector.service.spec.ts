import { InjectorService } from './injector.service'

describe('Injector Service', () => {
  let injector: InjectorService

  beforeEach(() => {
    injector = new InjectorService()
    injector.initProviders()
  })

  it('should initialize providers', () => {
    const providers = { foo: 'bar', num: 42 }

    injector.initProviders(providers)

    expect(injector.inject<string>('foo')).toBe('bar')
    expect(injector.inject<number>('num')).toBe(42)
  })

  it('should add providers to existing ones', () => {
    injector.initProviders({ foo: 'bar' })
    injector.addProviders({ num: 42 })

    expect(injector.inject<string>('foo')).toBe('bar')
    expect(injector.inject<number>('num')).toBe(42)
  })

  it('should override existing providers when adding', () => {
    injector.initProviders({ foo: 'bar' })
    injector.addProviders({ foo: 'baz' })

    expect(injector.inject<string>('foo')).toBe('baz')
  })

  it('should throw error if provider not found', () => {
    expect(() => injector.inject('missing')).toThrow('Injector Error: no provider found for missing')
  })

  it('should support different types of providers', () => {
    const fn = () => 123

    injector.initProviders({ func: fn, arr: [1, 2, 3] })

    expect(injector.inject<() => number>('func')).toBe(fn)
    expect(injector.inject<number[]>('arr')).toEqual([1, 2, 3])
  })
})
