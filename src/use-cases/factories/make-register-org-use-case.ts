import { RegisterOrgUseCase } from '../register-org-use-case.ts'
import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'

export function makeRegisterOrgUseCase() {
  const prismaOrgsRepository = new PrismaOrgsRepository()
  const registerOrgUseCase = new RegisterOrgUseCase(prismaOrgsRepository)

  return registerOrgUseCase
}