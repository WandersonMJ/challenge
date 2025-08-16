import { FetchOrgUseCase } from '../fetch-org-use-case.ts'
import { PrismaOrgsRepository } from '@/repositories/prisma/prisma-orgs-repository.ts'

export function makeFetchOrgUseCase() {
  const prismaOrgsRepository = new PrismaOrgsRepository()
  const fetchOrgUseCase = new FetchOrgUseCase(prismaOrgsRepository)

  return fetchOrgUseCase
}