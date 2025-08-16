import type { OrgsRepository } from '@/repositories/org-repository.ts'
import type { PetRepository } from '@/repositories/pet-repository.ts'
import type { Pet } from '@prisma/client'
import { type PetsFilter } from '@/@types/pet-filters.ts'

export interface FetchPetsUseCaseRequest {
  name?: string | undefined
  description?: string | undefined
  age?: string | undefined
  size?: string | undefined
  energy_level?: string | undefined
  idepence_level?: string | undefined
  enviroment?: string | undefined
  created_at?: Date | undefined
  petId?: string | undefined
  city: string
}

interface FetchPetsUseCaseResponse {
  pets: Pet[]
}

export class FetchPetsUseCase {
  constructor(
    private petRepository: PetRepository,
    private orgRepository: OrgsRepository
  ) {
    this.petRepository = petRepository
    this.orgRepository = orgRepository
  }

  async execute({
    city,
    age,
    created_at,
    description,
    energy_level,
    enviroment,
    idepence_level,
    name,
    size,
    petId
  }: FetchPetsUseCaseRequest): Promise<FetchPetsUseCaseResponse> {
    const orgs = await this.orgRepository.findManyByCity(city)

    if (!orgs) {
      throw new Error('Recurso não encontrado.')
    }
    
    const orgIds = orgs.map(item => item.id)

    const pets = await this.petRepository.findManyByFilters({
      petId,
      name,
      size,
      age,
      energy_level,
      enviroment,
      idepence_level,
      description,
      created_at,
      orgs: orgIds
    })
    
    return {
      pets
    }
  }
}