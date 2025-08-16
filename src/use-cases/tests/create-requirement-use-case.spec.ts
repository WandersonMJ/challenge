import { InMemoryPetRepository } from '@/repositories/in-memory/in-memory-pets-repository.ts'
import { InMemoryRequirementsRepository } from '@/repositories/in-memory/in-memory-requirements-repository.ts'
import { expect, describe, it, beforeEach } from 'vitest'
import { CreateRequirementUseCase } from '../create-requirement-use-case.ts'

let petsRepository: InMemoryPetRepository
let requirementRepository: InMemoryRequirementsRepository
let sut: CreateRequirementUseCase

describe('Create Requirement Use Case', () => {
  beforeEach(() => {
    petsRepository = new InMemoryPetRepository()
    requirementRepository = new InMemoryRequirementsRepository()
    sut = new CreateRequirementUseCase(requirementRepository, petsRepository)
  })

  it('shoul be able to create a requirement', async () => {
    const pet = await petsRepository.create({ 
      name: 'dante',
      age: '10',
      energy_level: '10',
      enviroment: '10',
      idepence_level: '123',
      org_id: '123',
      size: '123',
      description: '123'
    })

    const { requirement } = await sut.execute({
      description: 'Ele necessita de espaço.',
      pet_id: pet.id
    })

    expect(requirement.id).toEqual(expect.any(String))
  })
})