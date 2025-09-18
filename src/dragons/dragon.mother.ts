import type { Dragon } from './dragon.model'
import { DragonTypes } from './dragon.model'

export interface DragonBuilderOperations {
  withId(id: string): DragonBuilderOperations
  withName(name: string): DragonBuilderOperations
  withType(type: Dragon['type']): DragonBuilderOperations
  withAge(age: number): DragonBuilderOperations
  create(): Dragon
}

export class DragonMotherBuilder implements DragonBuilderOperations {
  private _id: string = '1'
  private _name: string = 'Smaug'
  private _type: Dragon['type'] = DragonTypes.FIRE
  private _age: number = 120

  withId(id: string): DragonBuilderOperations {
    this._id = id
    return this
  }

  withName(name: string): DragonBuilderOperations {
    this._name = name
    return this
  }

  withType(type: Dragon['type']): DragonBuilderOperations {
    this._type = type
    return this
  }

  withAge(age: number): DragonBuilderOperations {
    this._age = age
    return this
  }

  create(): Dragon {
    return {
      id: this._id,
      name: this._name,
      type: this._type,
      age: this._age
    }
  }
}
