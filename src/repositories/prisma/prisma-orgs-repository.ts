import { prisma } from '@/lib/prisma.ts'
import { Prisma, type Org } from '@prisma/client'
import type { OrgsRepository } from '../org-repository.ts'

export class PrismaOrgsRepository implements OrgsRepository {
  async create(data: Prisma.OrgCreateInput) {
    const org = await prisma.org.create({
      data
    })

    return org
  }

  async findByEmail(email: string) {
    const org = await prisma.org.findUnique({
      where: {
        email
      }
    })

    return org
  }

  async findById(id: string) {
    const org = await prisma.org.findUnique({
      where: {
        id
      }
    })

    if (!org) {
      return null
    }

    return org
  }

  async findManyByCity(city: string) {
    const orgs = await prisma.org.findMany({
      where: {
        city
      }
    })

    return orgs
  }
}