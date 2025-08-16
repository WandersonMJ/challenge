import { CreatePhotoUseCase } from '../create-photo-use-case.ts'
import { PrismaPhotosRepository } from '@/repositories/prisma/prisma-photo-repository.ts'
import { PrismaPetRepository } from '@/repositories/prisma/prisma-pets-repository.ts'

export function makeCreatePhotoUseCase() {
  const prismaPhotosRepository = new PrismaPhotosRepository()
  const prismaPetRepository = new PrismaPetRepository()
  const createPhotoUseCase = new CreatePhotoUseCase(prismaPetRepository, prismaPhotosRepository)

  return createPhotoUseCase
}