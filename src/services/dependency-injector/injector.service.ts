type ProviderRecord = Record<string, unknown>

interface Injector {
  initProviders: (providers?: ProviderRecord) => void
  addProviders: (providers: ProviderRecord) => void
  inject: <T>(name: string) => T
}

export class InjectorService implements Injector {
  private providers: ProviderRecord = {}

  initProviders(providers: ProviderRecord = {}) {
    this.providers = { ...providers }
  }

  addProviders(providers: ProviderRecord) {
    this.providers = {
      ...this.providers,
      ...providers
    }
  }

  inject<T>(name: string): T {
    const provider = this.providers[name] as T

    if (!provider) {
      throw new Error(`Injector Error: no provider found for ${name}`)
    }

    return provider
  }
}

export const injectorService = new InjectorService()
