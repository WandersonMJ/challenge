import { prisma } from '@/lib/prisma.ts'
import { Prisma } from '@prisma/client'
import type { PhotosRepository } from '../photo-repository.ts'

export class PrismaPhotosRepository implements PhotosRepository {
  async create(data: Prisma.PhotoUncheckedCreateInput) {
    const photo = await prisma.photo.create({
      data
    })

    return photo
  }
}