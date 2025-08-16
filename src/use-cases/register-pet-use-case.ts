import type { OrgsRepository } from '@/repositories/org-repository.ts'
import type { PetRepository } from '@/repositories/pet-repository.ts'
import type { Pet } from '@prisma/client'

interface RegisterPetUseCaseRequest {
  name: string
  size: string
  age: string
  energy_level: string
  enviroment: string
  idepence_level: string
  org_id: string
  description?: string | null
}

interface RegisterPetUseCaseResponse {
  pet: Pet
}

export class RegisterPetUseCase {
  constructor(
    private petRepository: PetRepository,
    private orgRepository: OrgsRepository
  ) {
    this.petRepository = petRepository
    this.orgRepository = orgRepository
  }

  async execute({
    name,
    age,
    energy_level,
    enviroment,
    idepence_level,
    org_id,
    size,
    description = null
  }: RegisterPetUseCaseRequest): Promise<RegisterPetUseCaseResponse> {
    const org = await this.orgRepository.findById(org_id)

    if (!org) {
      throw new Error('Recurso não encontrado.')
    }

    const pet = await this.petRepository.create({
      name,
      size,
      age,
      energy_level,
      enviroment,
      idepence_level,
      org_id,
      description,
    })

    return {
      pet
    }
  }
}