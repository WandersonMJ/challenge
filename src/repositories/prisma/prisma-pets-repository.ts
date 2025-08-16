import { prisma } from '@/lib/prisma.ts'
import { Prisma } from '@prisma/client'
import type { PetRepository, PetFilters } from '../pet-repository.ts'

export class PrismaPetRepository implements PetRepository {
  async create(data: Prisma.PetUncheckedCreateInput) {
    const pet = await prisma.pet.create({
      data
    })

    return pet
  }

  async findById(id: string) {
    const pet = await prisma.pet.findUnique({
      where: {
        id
      }
    })

    if (!pet) {
      return null
    }

    return pet
  }

  async findManyByFilters(filters: PetFilters) {
    const whereClause: any = {};

    if (filters.petId) {
      whereClause.id = filters.petId;
    }

    if (filters.orgs && filters.orgs.length > 0) {
      whereClause.org_id = { in: filters.orgs };
    }

    if (filters.created_at) {
      whereClause.created_at = filters.created_at;
    }

    if (filters.age) {
      whereClause.age = filters.age;
    }

    if (filters.description) {
      whereClause.description = { contains: filters.description, mode: 'insensitive' };
    }

    if (filters.enviroment) {
      whereClause.enviroment = filters.enviroment;
    }

    if (filters.name) {
      whereClause.name = { contains: filters.name, mode: 'insensitive' };
    }

    if (filters.size) {
      whereClause.size = filters.size;
    }

    if (filters.energy_level) {
      whereClause.energy_level = filters.energy_level;
    }

    const pets = await prisma.pet.findMany({
      where: whereClause,
    });

    return pets;
  }
}