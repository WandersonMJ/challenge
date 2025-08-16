import type { Prisma, Org } from '@prisma/client'
import type { OrgsRepository } from '../org-repository.ts'
import { randomUUID } from 'node:crypto'

export class InMemoryOrgsRepository implements OrgsRepository {
  public items: Org[] = []

  async create(data: Prisma.OrgCreateInput) {
    const org: Org = {
      id: randomUUID(),
      name: data.name,
      email: data.email,
      password_hash: data.password_hash,
      address: data.address,
      CEP: data.CEP,
      city: data.city,
      state: data.state,
      whatsapp: data.whatsapp,
      responsible_name: data.responsible_name,
      created_at: new Date()
    }

    this.items.push(org)

    return org
  }

  async findByEmail(email: string) {
    const org = this.items.find((item: Org) => item.email === email)

    if (!org) {
      return null
    }

    return org
  }

  async findById(id: string) {
    const org = this.items.find((item: Org) => item.id === id)

    if (!org) {
      return null
    }

    return org
  }

  async findManyByCity(city: string) {
    const orgs = this.items.filter((item: Org) => item.city === city)

    return orgs
  }
}