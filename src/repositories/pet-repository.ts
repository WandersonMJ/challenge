import { Prisma, type Pet } from '@prisma/client'
import { type PetsFilter } from '@/@types/pet-filters.ts'

export interface PetFilters extends Omit<PetsFilter, 'city'> {
  petId?: string | undefined
  orgs: string[]
}

export interface PetRepository {
  create(data: Prisma.PetUncheckedCreateInput): Promise<Pet>
  findById(petId: string): Promise<Pet | null>
  findManyByFilters(filters: PetFilters): Promise<Pet[]>
}