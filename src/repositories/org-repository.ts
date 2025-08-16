import { Prisma, type Org } from '@prisma/client'

export interface OrgsRepository {
  create(data: Prisma.OrgCreateInput): Promise<Org>
  findByEmail(email: string): Promise<Org | null>
  findById(orgId: string): Promise<Org | null>
  findManyByCity(city: string): Promise<Org[] | null>
}