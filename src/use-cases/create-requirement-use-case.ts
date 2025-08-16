import type { RequirementsRepository } from '@/repositories/requirement-repository.ts'
import type { PetRepository } from '@/repositories/pet-repository.ts'
import type { Requirement } from '@prisma/client'

interface CreateRequirementUseCaseRequest {
  pet_id: string
  description: string 
}

interface CreateRequirementUseCaseResponse {
  requirement: Requirement
}

export class CreateRequirementUseCase {
  constructor(
    private requirementRepository: RequirementsRepository,
    private petRepository: PetRepository,
  ) {
    this.requirementRepository = requirementRepository
    this.petRepository = petRepository
  }

  async execute({
    pet_id,
    description
  }: CreateRequirementUseCaseRequest): Promise<CreateRequirementUseCaseResponse> {
    const pet = await this.petRepository.findById(pet_id)

    if (!pet) {
      throw new Error()
    }

    const requirement = await this.requirementRepository.create({
      description,
      pet_id: pet.id,
    })

    return {
      requirement
    }
  }
}