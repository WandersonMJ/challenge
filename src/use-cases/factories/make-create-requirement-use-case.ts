import { CreateRequirementUseCase } from '../create-requirement-use-case.ts'
import { PrismaPetRepository } from '@/repositories/prisma/prisma-pets-repository.ts'
import { PrismaRequirementsRepository } from '@/repositories/prisma/prisma-requirements-repository.ts'

export function makeCreateRequirementUseCase() {
  const prismaRequirementsRepository = new PrismaRequirementsRepository()
  const prismaPetRepository = new PrismaPetRepository()
  const createRequirementUseCase = new CreateRequirementUseCase(prismaRequirementsRepository, prismaPetRepository)

  return createRequirementUseCase
}