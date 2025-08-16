import type { Prisma, Pet } from '@prisma/client'
import type { PetRepository, PetFilters } from '../pet-repository.ts'
import { randomUUID } from 'node:crypto'

export class InMemoryPetRepository implements PetRepository {
  public items: Pet[] = []

  async create(data: Prisma.PetUncheckedCreateInput) {
    const pet: Pet = {
      id: randomUUID(),
      name: data.name,
      age: data.age,
      description: data.description ?? null,
      energy_level: data.energy_level,
      enviroment: data.enviroment,
      idepence_level: data.idepence_level,
      org_id: data.org_id,
      size: data.size,
      created_at: new Date()
    }

    this.items.push(pet)

    return pet
  }

  async findById(id: string) {
    const pet = this.items.find((item: Pet) => item.id === id)

    if (!pet) {
      return null
    }

    return pet
  }


  async findManyByFilters(filters: PetFilters) {
    let pets = this.items;

    if (filters.petId) {
      pets = pets.filter(item => item.id === filters.petId)
    }

    if (filters.created_at) {
      pets = pets.filter(item => item.created_at === filters.created_at)
    }

    if (filters.age) {
      pets = pets.filter(item => item.age === filters.age)
    }

    if (filters.description) {
      pets = pets.filter(item => item.description?.includes(filters.description || ''))
    }

    if (filters.enviroment) {
      pets = pets.filter(item => item.enviroment === filters.enviroment)
    }

    if (filters.name) {
      pets = pets.filter(item => item.name.includes(filters.name || ''))
    }

    if (filters.size) {
      pets = pets.filter(item => item.size === filters.size)
    }

    if (filters.energy_level) {
      pets = pets.filter(item => item.energy_level === filters.energy_level)
    }

    return pets;
  }
}