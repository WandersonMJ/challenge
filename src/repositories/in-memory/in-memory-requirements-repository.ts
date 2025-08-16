import type { Prisma, Requirement } from '@prisma/client'
import type { RequirementsRepository } from '../requirement-repository.ts'
import { randomUUID } from 'node:crypto'

export class InMemoryRequirementsRepository implements RequirementsRepository {
  public items: Requirement[] = []

  async create(data: Prisma.RequirementUncheckedCreateInput) {
    const requirement: Requirement = {
      id: randomUUID(),
      description: data.description,
      pet_id: data.pet_id
    }

    this.items.push(requirement)

    return requirement
  }
}