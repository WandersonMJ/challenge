import { FetchPetsUseCase } from '../fetch-pets-use-case.ts'
import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'
import { PrismaPetRepository } from '@/repositories/prisma/prisma-pets-repository.ts'

export function makeFetchPetsUseCase() {
  const prismaOrgsRepository = new PrismaOrgsRepository()
  const prismaPetRepository = new PrismaPetRepository()
  const fetchPetsUseCase = new FetchPetsUseCase(prismaPetRepository, prismaOrgsRepository)

  return fetchPetsUseCase
}