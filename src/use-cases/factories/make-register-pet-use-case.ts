import { PrismaPetRepository } from '@/repositories/prisma/prisma-pets-repository.ts'
import { RegisterPetUseCase } from '../register-pet-use-case.ts'
import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'

export function makeRegisterPetUseCase() {
  const prismaOrgsRepository = new PrismaOrgsRepository()
  const prismaPetsRepository = new PrismaPetRepository()
  const registerPetUseCase = new RegisterPetUseCase(prismaPetsRepository, prismaOrgsRepository)

  return registerPetUseCase
}