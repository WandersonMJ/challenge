import { prisma } from '@/lib/prisma.ts'
import { Prisma } from '@prisma/client'
import type { RequirementsRepository } from '../requirement-repository.ts'

export class PrismaRequirementsRepository implements RequirementsRepository {
  async create(data: Prisma.RequirementUncheckedCreateInput) {
    const requirement = await prisma.requirement.create({
      data
    })

    return requirement
  }
}