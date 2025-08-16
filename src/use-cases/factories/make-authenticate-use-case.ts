import { PrismaUsersRepository } from '@/repositories/prisma/prisma-users-repository.ts'
import { AuthenticateUseCase } from '../authenticate.ts'
import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'

export function makeAuthenticateUseCase() {
  const prismaUsersRepository = new PrismaUsersRepository()
  const prismaOrgsRepository = new PrismaOrgsRepository()
  const authenticateUseCase = new AuthenticateUseCase(prismaUsersRepository, prismaOrgsRepository)

  return authenticateUseCase
}