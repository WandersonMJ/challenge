import type { Prisma, Photo } from '@prisma/client'
import type { PhotosRepository } from '../photo-repository.ts'
import { randomUUID } from 'node:crypto'

export class InMemoryPhotosRepository implements PhotosRepository {
  public items: Photo[] = []

  async create(data: Prisma.PhotoUncheckedCreateInput) {
    const photo: Photo = {
      id: randomUUID(),
      url: data.url,
      pet_id: data.pet_id
    }

    this.items.push(photo)

    return photo
  }
}